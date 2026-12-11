/* ============================================================
   ORÐFLOKKAGREINING  –  hér breytir þú setningunum.

   Yfirfarið svörin – málið.is og bin.arnastofnun.is eru góðar
   heimildir.

   SVONA BÆTIR ÞÚ VIÐ SETNINGU:
        Svangur/lo köttur/no borðar/so fisk./no
   •  Ein setning í hverri línu. Á eftir hverju orði kemur skástrik
      og skammstöfun á orðflokknum, án bils.
   •  Punktur og komma fara á undan skástrikinu:  fisk./no
   •  Ef tvö svör eru rétt má skrifa þau bæði:  til/fs|ao

   SKAMMSTAFANIR:
      no = nafnorð        lo = lýsingarorð     so = sögn
      fn = fornafn        to = töluorð         gr = greinir
      ao = atviksorð      fs = forsetning      st = samtenging
      nh = nafnháttarmerki                     uh = upphrópun

   •  Undir == Létt == eiga bara að vera nafnorð, sagnir og
      lýsingarorð.
   •  Ekki nota táknið ` (öfugt högg) og ekki eyða því sem er
      fremst og aftast.
   ============================================================ */

// Hve margar setningar í hverjum leik
const ORDFLOKKAR_FJOLDI = 5;

const ORDFLOKKAR = String.raw`

== Létt ==
Gamall/lo jólasveinn/no gefur/so gjafir./no
Svangur/lo köttur/no borðar/so fisk./no
Lítil/lo börn/no elska/so jól./no
Hvítur/lo snjór/no fellur./so
Grýla/no eldar/so heitan/lo graut./no
Kát/lo stelpa/no syngur/so jólalög./no
Amma/no bakar/so góðar/lo smákökur./no
Stúfur/no borðar/so hangikjöt./no
Falleg/lo stjarna/no skín./so
Duglegir/lo krakkar/no skreyta/so stórt/lo jólatré./no

== Miðlungs ==
Ég/fn sá/so stóran/lo hest/no við/fs húsið./no
Stelpan/no les/so bók/no og/st strákurinn/no sefur./so
Æ,/uh ég/fn gleymdi/so húfunni!/no
Hann/fn ætlar/so að/nh baka/so tvær/to kökur./no
Tveir/to hundar/no hlupu/so hratt./ao
Amma/no mín/fn á/so þrjá/to ketti./no
Við/fn förum/so alltaf/ao í/fs kirkju./no
Hinn/gr gamli/lo maður/no gekk/so hægt./ao
Úff,/uh þetta/fn er/so erfitt!/lo
Strákurinn/no er/so svangur/lo en/st hann/fn vill/so ekki/ao borða./so

== Erfitt ==
Þegar/st Grýla/no vaknaði/so var/so hún/fn mjög/ao svöng./lo
Börnin/no hlupu/so út/ao í/fs garð/no og/st byggðu/so stóran/lo snjókarl./no
Ef/st þú/fn hjálpar/so mér/fn að/nh skreyta/so fáum/so við/fn okkur/fn heitt/lo kakó./no
Hinn/gr forni/lo bær/no stendur/so enn/ao undir/fs háu/lo fjalli./no
Afi/no las/so fjórar/to langar/lo sögur/no fyrir/fs okkur/fn en/st við/fn vildum/so samt/ao ekki/ao sofna./so
Æ,/uh nú/ao gleymdi/so pabbi/no að/nh kaupa/so laufabrauð/no handa/fs ömmu!/no
Litli/lo drengurinn/no sagði/so að/st hundurinn/no hefði/so stolið/so tveimur/to skóm./no
Þrettán/to jólasveinar/no koma/so til/fs byggða/no og/st sá/fn síðasti/lo heitir/so Kertasníkir./no
Hvorki/st rigning/no né/st rok/no gat/so stöðvað/so okkur./fn
Mamma/no spurði/so hvort/st einhver/fn hefði/so séð/so rauðu/lo húfuna/no hennar./fn

`;
