// 1. Load the 'dotenv' tool so we can read your .env file
require('dotenv').config();

// 2. Import the Supabase "Translator" library
const { createClient } = require('@supabase/supabase-js');

// 3. Get your URL and Key from the .env file
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

// 4. Create the 'Connection Object'
// This is the "Vault Key" that your other files will use.
const supabase = createClient(supabaseUrl, supabaseKey);

// 5. Export it so your controllers can use it
module.exports = supabase;