// Importer les types nécessaires
import { RowID, RowElement } from './interface';

// Déclaration des fonctions du fichier crud.js
export function insertRow(row: RowElement): RowID;
export function deleteRow(rowId: RowID): void;
export function updateRow(rowId: RowID, row: RowElement): RowID;
