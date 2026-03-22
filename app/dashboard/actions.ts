"use server"
import { query } from "@/lib/db";
import { headers, cookies } from "next/headers";
import { revalidatePath } from "next/cache";

export interface UOM{
    id: string;
    name: string;
    description: string;
}

export interface testCategory{
    id: string;
    name: string;
    description: string;
}

export interface medicalTest{
    id: string;
    name: string;
    category: string;
    unit: string;
    normalmin: string;
    normalmax: string;
}

export interface medicalTestFormData{
    id: string;
    name: string;
    description: string;
    iduom: string;
    idcategory: string;
    normalmin: string;
    normalmax: string;
}

//read
//UOM
export async function getAllUOMS(): Promise<UOM[]> {
    const { rows } = await query<UOM>('SELECT * FROM public.uom ORDER BY id ASC');
    return rows;
}
export async function getUOM(expectedUomId?: string): Promise<UOM | null> {
    const { rows } = await query<UOM>('SELECT * FROM public.uom WHERE id = $1', [expectedUomId]);
    return rows[0] || null;
}

//test category
export async function getAllTestCategories(): Promise<testCategory[]> {
    const { rows } = await query<testCategory>('SELECT * FROM public.testcategories ORDER BY id ASC');
    return rows;
}
export async function getTestCategory(expectedTestCategoryId?: string): Promise<testCategory | null> {
    const { rows } = await query<testCategory>('SELECT * FROM public.testcategories WHERE id = $1', [expectedTestCategoryId]);
    return rows[0] || null;
}

//medical test
export async function getAllMedicalTests(): Promise<medicalTest[]> {
    const { rows } = await query<medicalTest>('SELECT mt.id, mt.name, tc.name AS category, u.name AS unit, mt.normalmin, mt.normalmax FROM public.medicaltests mt JOIN public.testcategories tc ON mt.idcategory = tc.id JOIN public.uom u ON mt.iduom = u.id');
    return rows;
}
export async function getMedicalTest(expectedMedicalTestId?: string): Promise<medicalTest | null> {
    const { rows } = await query<medicalTest>('SELECT mt.name, tc.name AS category, u.name AS unit, mt.normalmin, mt.normalmax FROM public.medicaltests mt JOIN public.testcategories tc ON mt.idcategory = tc.id JOIN public.uom u ON mt.iduom = u.id WHERE mt.id = $1', [expectedMedicalTestId]);
    return rows[0] || null;
}

export async function getMedicalTestForEdit(expectedMedicalTestId?: string): Promise<medicalTestFormData | null> {
    const { rows } = await query<medicalTestFormData>('SELECT id, name, description, iduom, idcategory, normalmin, normalmax FROM public.medicaltests WHERE id = $1', [expectedMedicalTestId]);
    return rows[0] || null;
}

//create
export async function createUOM(name: string, description: string): Promise<void> {
    await query('INSERT INTO public.uom (name, description) VALUES ($1, $2)', [name, description]);
}
export async function createTestCategory(name: string, description: string): Promise<void> {
    await query('INSERT INTO public.testcategories (name, description) VALUES ($1, $2)', [name, description]);
}
export async function createMedicalTest(name: string, description: string, uom_id: string, test_category_id: string, normalmin?: string, normalmax?: string): Promise<void> {
    await query('INSERT INTO public.medicaltests (name, description, iduom, idcategory, normalmin, normalmax) VALUES ($1, $2, $3, $4, $5, $6)', [name, description, uom_id, test_category_id, normalmin || '', normalmax || '']);
}


//update
export async function updateUOM(id: string, name: string, description: string): Promise<void> {
    await query('UPDATE public.uom SET name = $2, description = $3 WHERE id = $1', [id, name, description]);
}
export async function updateTestCategory(id: string, name: string, description: string): Promise<void> {
    await query('UPDATE public.testcategories SET name = $2, description = $3 WHERE id = $1', [id, name, description]);
}
export async function updateMedicalTest(id: string, name: string, description: string, uom_id: string, test_category_id: string, normalmin?: string, normalmax?: string): Promise<void> {
    await query('UPDATE public.medicaltests SET name = $2, description = $3, iduom = $4, idcategory = $5, normalmin = $6, normalmax = $7 WHERE id = $1', [id, name, description, uom_id, test_category_id, normalmin || '', normalmax || '']);
}

//delete
export async function deleteUOM(id: string): Promise<void> {
    await query('DELETE FROM public.uom WHERE id = $1', [id]);
}
export async function deleteTestCategory(id: string): Promise<void> {
    await query('DELETE FROM public.testcategories WHERE id = $1', [id]);
}

export async function deleteMedicalTest(id: string): Promise<void> {
    await query('DELETE FROM public.medicaltests WHERE id = $1', [id]);
}

//sample

// export interface Role {
//     id: string;
//     description: string;
// }

// export async function getRoles(): Promise<Role[]> {
//     const { rows } = await query<Role>('SELECT id, description FROM public.roles ORDER BY id ASC');
//     return rows;
// }

// export async function addRole(id: string, description: string): Promise<void> {
//     await query('INSERT INTO public.roles (id, description) VALUES ($1, $2)', [id, description]);
// }

// export async function deleteRole(id: string): Promise<void> {
//     await query('DELETE FROM public.roles WHERE id = $1', [id]);
// }

// export async function updateRole(id: string, description: string): Promise<void> {
//     await query('UPDATE public.roles SET description = $2 WHERE id = $1', [id, description]);
// }