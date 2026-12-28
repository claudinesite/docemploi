import 'server-only'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

// Facultatif : adresses autorisées, séparées par des virgules (variable ADMIN_EMAILS dans Vercel).
// Sans cette variable, tout compte connecté est considéré comme administrateur.
const EMAILS = (process.env.ADMIN_EMAILS ?? '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean)

/**
 * À appeler au début de chaque action et de chaque page de l’admin.
 * proxy.ts redirige les visiteurs, mais une action peut être appelée directement :
 * la vérification doit donc aussi se faire ici.
 */
export async function exigerAdmin() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/admin/login')
    if (EMAILS.length > 0 && !EMAILS.includes(user.email?.toLowerCase() ?? '')) {
        await supabase.auth.signOut()
        redirect('/admin/login?error=1')
    }
    return supabase
}
