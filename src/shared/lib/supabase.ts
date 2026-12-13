import "react-native-url-polyfill/auto";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Platform } from "react-native";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Faltan EXPO_PUBLIC_SUPABASE_URL o EXPO_PUBLIC_SUPABASE_ANON_KEY. Copia .env.example a .env y complétalas.",
  );
}

/**
 * Cliente único de Supabase para toda la app.
 * La sesión se guarda en AsyncStorage para que el usuario no tenga que
 * iniciar sesión cada vez que abre la app.
 */
// En web, si algún día se vuelve a renderizar en el servidor (Node), no existe `window`
// ni almacenamiento: ahí el cliente se crea sin sesión persistente para no reventar.
const enServidor = Platform.OS === "web" && typeof window === "undefined";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    ...(enServidor ? {} : { storage: AsyncStorage }),
    autoRefreshToken: !enServidor,
    persistSession: !enServidor,
    detectSessionInUrl: false,
  },
});
