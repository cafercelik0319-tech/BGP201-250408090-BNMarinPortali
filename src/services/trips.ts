import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import type { Timestamp } from 'firebase/firestore';
import { db } from './firebase';
import type { FuelType, Trip, TripInput } from '../types';

const TRIPS_COLLECTION = 'trips';

/** Firestore belgesinin sakladigi alanlar. */
interface TripDocument {
  uid: string;
  title: string;
  note: string;
  distanceNm: number;
  speedKnot: number;
  horsePower: number;
  fuelType: FuelType;
  pricePerLiter: number;
  liters: number;
  cost: number;
  durationMin: number;
  createdAt: Timestamp | null;
}

/** CREATE: yeni sefer ekler. */
export async function addTrip(input: TripInput): Promise<void> {
  await addDoc(collection(db, TRIPS_COLLECTION), {
    ...input,
    createdAt: serverTimestamp(),
  });
}

/** READ: kullanicinin seferlerini en yeniden eskiye listeler. */
export async function getTrips(uid: string): Promise<Trip[]> {
  // Tek alanli sorgu: ek Firestore indeksi gerektirmez. Siralama telefonda yapilir.
  const tripsQuery = query(collection(db, TRIPS_COLLECTION), where('uid', '==', uid));
  const snapshot = await getDocs(tripsQuery);

  const trips = snapshot.docs.map((document) => {
    const data = document.data() as TripDocument;
    return {
      id: document.id,
      uid: data.uid,
      title: data.title,
      note: data.note,
      distanceNm: data.distanceNm,
      speedKnot: data.speedKnot,
      horsePower: data.horsePower,
      fuelType: data.fuelType,
      pricePerLiter: data.pricePerLiter,
      liters: data.liters,
      cost: data.cost,
      durationMin: data.durationMin,
      createdAt: data.createdAt ? data.createdAt.toMillis() : Date.now(),
    };
  });

  return trips.sort((a, b) => b.createdAt - a.createdAt);
}

/** UPDATE: seferin baslik ve notunu gunceller. */
export async function updateTrip(
  id: string,
  changes: { title: string; note: string },
): Promise<void> {
  await updateDoc(doc(db, TRIPS_COLLECTION, id), changes);
}

/** DELETE: seferi siler. */
export async function deleteTrip(id: string): Promise<void> {
  await deleteDoc(doc(db, TRIPS_COLLECTION, id));
}
