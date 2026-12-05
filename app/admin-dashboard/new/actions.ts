"use server"

import { auth, firestore } from '@/firebase/server'
import { Property } from '@/types/property'
import { propertyDataSchema } from '@/validation/propertySchema'

type ISaveNewProperty = Omit<Property, "id">

export async function saveNewProperty(data: ISaveNewProperty, token: string) {
  const verifiedToken = await auth.verifyIdToken(token)
  if (!verifiedToken.admin) {
    return {
      error: true,
      message: "Unauthorized"
    }
  }

  const validatedProperty = propertyDataSchema.safeParse(data)
  if (!validatedProperty.success) {
    return {
      error: true,
      message: validatedProperty.error.issues[0].message || "An error occurred"
    }
  }

  const savedProperty = await firestore.collection("properties").add({
    ...validatedProperty.data,
    createdAt: new Date(),
    updatedAt: new Date()
  })

  return { propertyId: savedProperty.id }
}