
let prixUnitaire = 250;
let quantite = 5;

let total = prixUnitaire * quantite;


let taxe = total * 0.10;


let totalAvecTaxe = total + taxe;


console.log(`Prix unitaire : ${prixUnitaire} gourdes`);
console.log(`Quantité : ${quantite}`);
console.log(`Total sans taxe : ${total.toFixed(2)} gourdes`);
console.log(`Taxe : ${taxe.toFixed(2)} gourdes`);
console.log(`Total à payer : ${totalAvecTaxe.toFixed(2)} gourdes`);


console.log(`Le total dépasse 1000 gourdes : ${totalAvecTaxe > 1000}`);
