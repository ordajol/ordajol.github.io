/* ============================================================
   STJÖRNURNAR  –  hér ræður þú hvað þarf til að fá stjörnur.
   Breyttu bara tölunum.

   Ljóðadagatalið: ein stjarna fyrir hvert ljóð sem er rétt
   (hálf stjarna ef svarið var sýnt).
   Allir hinir leikirnir: mest þrjár stjörnur hver.
   ============================================================ */

// Krossgátan: tíminn í mínútum
const STJORNUR_KROSSGATA = {
  þrjár: 5,    // undir 5 mínútum  = 3 stjörnur
  tvær: 10     // undir 10 mínútum = 2 stjörnur, annars 1
};

// Orðla: fjöldi tilrauna
const STJORNUR_ORDLA = {
  þrjár: 3,    // í mesta lagi 3 tilraunir = 3 stjörnur
  tvær: 5      // í mesta lagi 5 tilraunir = 2 stjörnur, annars 1
};

// Fallbeygingar, Samheiti, Stafsetning og Orðflokkar: prósent rétt
const STJORNUR_PROSENT = {
  þrjár: 100,
  tvær: 70,
  ein: 50
};

// Viðurkenningarskjalið: hve margar stjörnur þarf til að fá það
// 0 = allar stjörnurnar. Settu t.d. 1 til að sýna skjalið í kynningu.
const STJORNUR_SKJAL = 20;
