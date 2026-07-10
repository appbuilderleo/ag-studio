import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { INITIAL_PRODUCTS } from '../src/data.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

const JWT_SECRET = process.env.JWT_SECRET || 'ag-studio-super-secret-key';

// Load environment variables from .env file
dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Security Middlewares
app.use(helmet());

// Configure CORS
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL || 'https://ag-studio.vercel.app' 
    : 'http://localhost:3000',
  credentials: true
}));

// Global Rate Limiting
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 200, // Limit each IP to 200 requests per `window`
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Muitas requisições. Por favor, tente novamente mais tarde.' }
});
app.use(globalLimiter);

// Login Rate Limiting (Stricter)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5, // Limit each IP to 5 requests per 15 minutes for login
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Muitas tentativas de login. Conta temporariamente bloqueada por 15 minutos.' }
});

// Reduce JSON payload limit to protect against DoS
app.use(express.json({ limit: '10mb' }));

const prisma = new PrismaClient();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Create Nodemailer transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_PORT === '465',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Seed data if DB is empty
async function seedDatabase() {
  try {
    const count = await prisma.product.count();
    if (count === 0) {
      console.log('Database empty. Seeding initial products...');
      for (const prod of INITIAL_PRODUCTS) {
        await prisma.product.create({
          data: {
            id: prod.id,
            name: prod.name,
            price: prod.price,
            category: prod.category,
            images: prod.images,
            sizes: prod.sizes,
            description: prod.description,
            details: prod.details,
            inStock: prod.inStock,
            colors: {
              create: prod.colors.map(c => ({
                name: c.name,
                code: c.code
              }))
            }
          }
        });
      }
      console.log('Seeding completed!');
    }

    const userCount = await prisma.user.count();
    if (userCount === 0) {
      console.log('No users found. Creating default ADMIN...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await prisma.user.create({
        data: {
          email: 'admin@agstudio.com',
          password: hashedPassword,
          name: 'Gestor',
          lastName: 'Principal',
          role: 'ADMIN'
        }
      });
      console.log('Default ADMIN created: admin@agstudio.com / admin123');
    }

  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

seedDatabase();

// --- AUTH API ---
const authenticateToken = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (token == null) return res.status(401).json({ error: 'Não autorizado' });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    (req as any).user = user;
    next();
  });
};

app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name, lastName, address, city, postalCode } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'Email já registado' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Check if it's the first user, make them ADMIN
    const userCount = await prisma.user.count();
    const role = userCount === 0 ? 'ADMIN' : 'CUSTOMER';

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        lastName,
        role,
        address,
        city,
        postalCode
      }
    });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

    const { password: _, ...userWithoutPassword } = user;
    res.json({ token, user: userWithoutPassword });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Erro ao registar utilizador' });
  }
});

app.post('/api/auth/login', loginLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    const { password: _, ...userWithoutPassword } = user;
    
    res.json({ token, user: userWithoutPassword });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Erro ao iniciar sessão' });
  }
});

app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const userId = (req as any).user.id;
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(404).json({ error: 'Utilizador não encontrado' });
    }
    const { password: _, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar perfil' });
  }
});

// --- PRODUCTS API ---
app.get('/api/products', async (req, res) => {
  try {
    const products = await prisma.product.findMany({ include: { colors: true, collection: true } });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const data = req.body;
    const newProduct = await prisma.product.create({
      data: {
        name: data.name,
        price: data.price,
        category: data.category,
        gender: data.gender,
        images: data.images,
        sizes: data.sizes,
        description: data.description,
        details: data.details,
        inStock: data.inStock,
        collectionId: data.collectionId || null,
        colors: {
          create: data.colors.map((c: any) => ({ name: c.name, code: c.code }))
        }
      },
      include: { colors: true, collection: true }
    });
    res.json(newProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const data = req.body;
    // We need to delete old colors and insert new ones
    await prisma.color.deleteMany({ where: { productId: req.params.id } });

    const updatedProduct = await prisma.product.update({
      where: { id: req.params.id },
      data: {
        name: data.name,
        price: data.price,
        category: data.category,
        gender: data.gender,
        images: data.images,
        sizes: data.sizes,
        description: data.description,
        details: data.details,
        inStock: data.inStock,
        collectionId: data.collectionId || null,
        colors: {
          create: data.colors.map((c: any) => ({ name: c.name, code: c.code }))
        }
      },
      include: { colors: true, collection: true }
    });
    res.json(updatedProduct);
  } catch (error) {
    console.error('Failed to update product', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    await prisma.product.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// --- ORDERS API ---
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await prisma.order.findMany({ 
      include: { items: true },
      orderBy: { date: 'desc' }
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const data = req.body;
    const newOrder = await prisma.order.create({
      data: {
        id: data.id,
        clientName: data.clientName,
        clientLastName: data.clientLastName,
        email: data.email,
        address: data.address,
        complement: data.complement,
        postalCode: data.postalCode,
        city: data.city,
        total: data.total,
        status: data.status,
        date: new Date(data.date),
        userId: data.userId || null,
        items: {
          create: data.items.map((item: any) => ({
            productName: item.productName,
            price: item.price,
            quantity: item.quantity,
            size: item.size,
            colorName: item.colorName
          }))
        }
      },
      include: { items: true }
    });
    res.json(newOrder);
  } catch (error) {
    console.error('Failed to create order', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

app.put('/api/orders/:id/status', async (req, res) => {
  try {
    const updated = await prisma.order.update({
      where: { id: req.params.id },
      data: { status: req.body.status },
      include: { items: true }
    });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

// --- STYLIST AI API ---
app.post('/api/stylist', async (req, res) => {
  try {
    const { history, message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    const liveProducts = await prisma.product.findMany({ include: { colors: true } });

    const SYSTEM_INSTRUCTION = `
You are an exclusive Personal Stylist for AG Studio, a high-end minimalist fashion brand.
Your goal is to help users select products from our catalog based on their style preferences, needs, or occasions.
Be concise, polite, and maintain an elegant, sophisticated tone. 
Always answer in Portuguese (Portugal/Mozambique).

Here is the current AG Studio catalog (in JSON format):
${JSON.stringify(liveProducts, null, 2)}

When suggesting a product, always mention its exact name and price. 
Do not hallucinate products that are not in this catalog. If the user asks for something we do not have, politely explain our current aesthetic and offer the closest available piece.
`;

    const formattedHistory = (history || []).map((msg: any) => ({
      role: msg.role === 'ai' ? 'model' : 'user',
      parts: [{ text: msg.text }]
    }));

    const contents = [...formattedHistory, { role: 'user', parts: [{ text: message }] }];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return res.json({ reply: response.text });
  } catch (error: any) {
    console.error('Error calling Gemini API:', error);
    return res.status(500).json({ error: 'Failed to generate response from AI Stylist.' });
  }
});

// --- NOTIFY ADMIN ---
// --- COLLECTIONS API ---
app.get('/api/collections', async (req, res) => {
  try {
    const collections = await prisma.collection.findMany({ include: { products: true } });
    res.json(collections);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch collections' });
  }
});

app.post('/api/collections', async (req, res) => {
  try {
    const data = req.body;
    const newCollection = await prisma.collection.create({
      data: {
        name: data.name,
        description: data.description,
        image: data.image
      },
      include: { products: true }
    });
    res.json(newCollection);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create collection' });
  }
});

app.put('/api/collections/:id', async (req, res) => {
  try {
    const data = req.body;
    const updatedCollection = await prisma.collection.update({
      where: { id: req.params.id },
      data: {
        name: data.name,
        description: data.description,
        image: data.image
      },
      include: { products: true }
    });
    res.json(updatedCollection);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update collection' });
  }
});

app.delete('/api/collections/:id', async (req, res) => {
  try {
    await prisma.collection.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete collection' });
  }
});

// --- ORDERS API ---
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: { items: true },
      orderBy: { date: 'desc' }
    });
    res.json(orders);
  } catch (error) {
    console.error('Failed to fetch orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const data = req.body;
    const newOrder = await prisma.order.create({
      data: {
        id: data.id,
        clientName: data.clientName,
        clientLastName: data.clientLastName,
        email: data.email,
        address: data.address,
        complement: data.complement,
        postalCode: data.postalCode,
        city: data.city,
        total: data.total,
        status: data.status,
        userId: data.userId,
        items: {
          create: data.items.map((item: any) => ({
            productName: item.productName,
            price: item.price,
            quantity: item.quantity,
            size: item.size,
            colorName: item.colorName
          }))
        }
      },
      include: { items: true }
    });
    res.json(newOrder);
  } catch (error) {
    console.error('Failed to create order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

app.put('/api/orders/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const updatedOrder = await prisma.order.update({
      where: { id: req.params.id },
      data: { status },
      include: { items: true }
    });
    res.json(updatedOrder);
  } catch (error) {
    console.error('Failed to update order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

app.post('/api/notify-admin', async (req, res) => {
  try {
    const { order } = req.body;
    if (!order) return res.status(400).json({ error: 'Order data is required' });

    const orderTotalFormatted = order.total.toLocaleString('pt-MZ') + ' MZM';
    const itemsList = order.items.map((item: any) => 
      `- ${item.quantity}x ${item.productName} (${item.size}) : ${(item.price * item.quantity).toLocaleString('pt-MZ')} MZM`
    ).join('\n');

    const messageText = `Nova Encomenda Recebida!\n\nID: ${order.id}\nData: ${new Date(order.date).toLocaleString('pt-MZ')}\n\nCliente:\nNome: ${order.clientName} ${order.clientLastName}\nEmail: ${order.email}\nEndereço: ${order.address}\n\nItens:\n${itemsList}\n\nTotal Pago: ${orderTotalFormatted}`;

    const notificationPromises: Promise<any>[] = [];

    if (process.env.SMTP_USER && process.env.ADMIN_EMAIL) {
      const mailOptions = {
        from: `"AG Studio Notificações" <${process.env.SMTP_USER}>`,
        to: process.env.ADMIN_EMAIL,
        subject: `[Nova Encomenda] ${order.id} - ${orderTotalFormatted}`,
        text: messageText,
      };
      notificationPromises.push(transporter.sendMail(mailOptions).catch(err => console.error('Email failed:', err)));
    }

    if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
      const telegramUrl = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`;
      notificationPromises.push(
        fetch(telegramUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text: messageText })
        }).catch(err => console.error('Telegram failed:', err))
      );
    }

    await Promise.allSettled(notificationPromises);
    return res.json({ success: true });
  } catch (error: any) {
    console.error('Error in notify-admin:', error);
    return res.status(500).json({ error: 'Failed to trigger notifications.' });
  }
});

// Settings Endpoints
app.get('/api/settings', async (req, res) => {
  try {
    let settings = await prisma.storeSettings.findFirst({
      include: { heroSlides: true }
    });
    if (!settings) {
      settings = await prisma.storeSettings.create({
        data: {
          isSliderEnabled: true
        },
        include: { heroSlides: true }
      });
    }
    res.json(settings);
  } catch (error) {
    console.error('Failed to get settings:', error);
    res.status(500).json({ error: 'Failed to get settings' });
  }
});

app.put('/api/settings', async (req, res) => {
  try {
    const data = req.body;
    const existing = await prisma.storeSettings.findFirst();
    if (!existing) {
      return res.status(404).json({ error: 'Settings not found' });
    }
    
    await prisma.heroSlide.deleteMany({ where: { storeSettingsId: existing.id } });
    
    const updatedSettings = await prisma.storeSettings.update({
      where: { id: existing.id },
      data: {
        isSliderEnabled: data.isSliderEnabled,
        heroSlides: {
          create: data.heroSlides.map((slide: any) => ({
            image: slide.image,
            title: slide.title,
            subtitle: slide.subtitle
          }))
        }
      },
      include: { heroSlides: true }
    });
    res.json(updatedSettings);
  } catch (error) {
    console.error('Failed to update settings:', error);
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

// --- USERS API (Admin & Gestor Management) ---
app.get('/api/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      where: {
        role: {
          in: ['ADMIN', 'GESTOR']
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(users);
  } catch (error) {
    console.error('Failed to get users:', error);
    res.status(500).json({ error: 'Failed to get users' });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { email, password, name, lastName, role } = req.body;
    
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ error: 'Email já está em uso.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        lastName: lastName || '',
        role: role || 'GESTOR'
      }
    });

    res.json(newUser);
  } catch (error: any) {
    console.error('Failed to create user:', error);
    res.status(500).json({ error: error.message || 'Failed to create user' });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({ where: { id } });
    res.json({ success: true });
  } catch (error) {
    console.error('Failed to delete user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { email, password, name, lastName, role } = req.body;

    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (email && email !== existing.email) {
      const emailTaken = await prisma.user.findUnique({ where: { email } });
      if (emailTaken) {
        return res.status(400).json({ error: 'Email já está em uso.' });
      }
    }

    const updateData: any = {
      name: name !== undefined ? name : existing.name,
      lastName: lastName !== undefined ? lastName : existing.lastName,
      email: email !== undefined ? email : existing.email,
      role: role !== undefined ? role : existing.role
    };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: updateData
    });

    res.json(updatedUser);
  } catch (error: any) {
    console.error('Failed to update user:', error);
    res.status(500).json({ error: error.message || 'Failed to update user' });
  }
});

if (process.env.NODE_ENV !== 'production') {
  app.listen(port, () => {
    console.log(`[Backend] AG Studio API listening on http://localhost:${port}`);
  });
}

export default app;

