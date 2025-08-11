import { Router } from 'express';
import { supabase, supabaseAdmin } from '../config/supabase.js';

const router = Router();

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return res.status(401).json({ error: error.message });
    }

    res.json({
      user: data.user,
      session: data.session,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    // Create user record if user was created
    if (data.user) {
      await supabaseAdmin
        .from('users')
        .insert({
          id: data.user.id,
          email: email,
          full_name: name || email.split('@')[0],
          role: 'user',
          is_active: true,
        });
    }

    res.json({
      user: data.user,
      message: 'Registration successful. Please check your email for verification.',
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// OAuth callback
router.get('/callback', async (req, res) => {
  try {
    const { code } = req.query;

    if (!code) {
      return res.status(400).json({ error: 'No code provided' });
    }

    // Exchange code for session
    const { data, error } = await supabase.auth.exchangeCodeForSession(String(code));

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    // Redirect to frontend with session
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    res.redirect(`${frontendUrl}/dashboard?session=${encodeURIComponent(JSON.stringify(data.session))}`);
  } catch (error) {
    console.error('OAuth callback error:', error);
    res.status(500).json({ error: 'OAuth callback failed' });
  }
});

// Logout
router.post('/logout', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (token) {
      await supabase.auth.signOut();
    }

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Logout failed' });
  }
});

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Get additional user data from users table
    let { data: userData } = await supabase
      .from('users')
      .select('*')
      .eq('email', user.email)
      .single();

    // If no user record exists, create one
    if (!userData && user.email) {
      const { data: newUser } = await supabaseAdmin
        .from('users')
        .insert({
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || user.email.split('@')[0],
          role: 'user',
          is_active: true,
        })
        .select()
        .single();
      
      userData = newUser;
    }

    res.json({
      ...user,
      full_name: userData?.full_name,
      role: userData?.role || 'user',
      is_active: userData?.is_active || false,
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to get user data' });
  }
});

export default router;