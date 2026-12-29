export interface Inventory {

  petrol: number;

  diesel: number;

  evSlots: number;

  lowPetrol: number;

  lowDiesel: number;

  addPetrol?: number;
  removePetrol?: number;

  addDiesel?: number;
  removeDiesel?: number;

}