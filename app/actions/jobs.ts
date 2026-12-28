'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

// Chaque action de ce fichier est appelable depuis le navigateur : on vérifie
// donc la session ici, en plus des règles RLS de Supabase.
async function exigerConnexion() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/admin/login')
    return supabase
}

export async function getAdminJobs(page: number = 1, limit: number = 10) {
    const supabase = await exigerConnexion()

    const offset = (page - 1) * limit

    const { data, error, count } = await supabase
        .from('jobs')
        .select('*, categories(nom)', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1)

    if (error) {
        console.error('Error fetching admin jobs:', error)
        return { data: [], count: 0 }
    }

    return { data, count }
}

export async function toggleJobPublish(id: string, currentStatus: boolean) {
    const supabase = await exigerConnexion()

    const { error } = await supabase.from('jobs').update({ est_publie: !currentStatus }).eq('id', id)

    if (error) {
        console.error('Error toggling publish status:', error)
        return { error: error.message }
    }

    revalidatePath('/admin/dashboard')
    revalidatePath('/')
    revalidatePath('/offres')
    return { success: true }
}

export async function deleteJob(id: string) {
    const supabase = await exigerConnexion()

    const { error } = await supabase.from('jobs').delete().eq('id', id)

    if (error) {
        console.error('Error deleting job:', error)
        return { error: error.message }
    }

    revalidatePath('/admin/dashboard')
    revalidatePath('/')
    revalidatePath('/offres')
    return { success: true }
}

export async function createJob(formData: FormData) {
    const supabase = await exigerConnexion()

    const titre = formData.get('titre') as string
    const nom_etablissement = formData.get('nom_etablissement') as string
    const ville_togolaise = formData.get('ville_togolaise') as string
    const type_contrat = formData.get('type_contrat') as string
    const description = formData.get('description') as string
    const contact_postulation = formData.get('contact_postulation') as string
    const categorie_id = formData.get('categorie_id') as string
    const date_limite_candidature = formData.get('date_limite_candidature') as string || null
    const slug = `${titre}-${nom_etablissement}-${Math.random().toString(36).substring(2, 7)}`.toLowerCase().replace(/[^a-z0-9]+/g, '-')

    const { error } = await supabase.from('jobs').insert({
        titre,
        nom_etablissement,
        ville_togolaise,
        type_contrat,
        description,
        contact_postulation,
        categorie_id,
        date_limite_candidature,
        slug,
        est_publie: false
    })

    if (error) {
        console.error('Error creating job:', error)
        throw new Error(error.message)
    }

    revalidatePath('/admin/dashboard')
    redirect('/admin/dashboard')
}

export async function getJobById(id: string) {
    const supabase = await createClient()
    const { data, error } = await supabase.from('jobs').select('*').eq('id', id).single()

    if (error) {
        console.error('Error fetching job:', error)
        return null
    }

    return data
}

export async function updateJob(id: string, formData: FormData) {
    const supabase = await exigerConnexion()

    const titre = formData.get('titre') as string
    const nom_etablissement = formData.get('nom_etablissement') as string
    const ville_togolaise = formData.get('ville_togolaise') as string
    const type_contrat = formData.get('type_contrat') as string
    const description = formData.get('description') as string
    const contact_postulation = formData.get('contact_postulation') as string
    const categorie_id = formData.get('categorie_id') as string
    const date_limite_candidature = formData.get('date_limite_candidature') as string || null

    const { error } = await supabase.from('jobs').update({
        titre,
        nom_etablissement,
        ville_togolaise,
        type_contrat,
        description,
        contact_postulation,
        categorie_id,
        date_limite_candidature,
    }).eq('id', id)

    if (error) {
        console.error('Error updating job:', error)
        throw new Error(error.message)
    }

    revalidatePath('/admin/dashboard')
    revalidatePath('/offres')
    redirect('/admin/dashboard')
}

export async function getCategories() {
    const supabase = await createClient()
    const { data, error } = await supabase.from('categories').select('*').order('nom')
    if (error) {
        console.error('Error fetching categories:', error)
        return []
    }
    return data
}

export async function createCategory(formData: FormData) {
    const supabase = await exigerConnexion()
    const nom = formData.get('nom') as string

    if (!nom) return { error: "Le nom est requis" }

    const { error } = await supabase.from('categories').insert({ nom })

    if (error) {
        console.error('Error creating category:', error)
        return { error: error.message }
    }

    revalidatePath('/admin/specialites')
    revalidatePath('/admin/offres/nouvelle')
    revalidatePath('/offres')
    return { success: true }
}

export async function updateCategory(id: string, formData: FormData) {
    const supabase = await exigerConnexion()
    const nom = formData.get('nom') as string

    if (!nom) return { error: "Le nom est requis" }

    const { error } = await supabase.from('categories').update({ nom }).eq('id', id)

    if (error) {
        console.error('Error updating category:', error)
        return { error: error.message }
    }

    revalidatePath('/admin/specialites')
    revalidatePath('/admin/offres/nouvelle')
    revalidatePath('/offres')
    return { success: true }
}

export async function deleteCategory(id: string) {
    const supabase = await exigerConnexion()

    // First check if there are any jobs using this category
    const { data: jobs, error: countError } = await supabase
        .from('jobs')
        .select('id')
        .eq('categorie_id', id)
        .limit(1)

    if (jobs && jobs.length > 0) {
        return { error: "Impossible de supprimer cette catégorie car des offres y sont encore rattachées." }
    }

    const { error } = await supabase.from('categories').delete().eq('id', id)

    if (error) {
        console.error('Error deleting category:', error)
        return { error: error.message }
    }

    revalidatePath('/admin/specialites')
    revalidatePath('/admin/offres/nouvelle')
    revalidatePath('/offres')
    return { success: true }
}
