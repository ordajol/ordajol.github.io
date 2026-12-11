/* ============================================================
   STAFSETNING  –  hér breytir þú orðunum og reglunum.

   Yfirfarið svörin – málið.is og bin.arnastofnun.is eru góðar
   heimildir.

   SVONA BÆTIR ÞÚ VIÐ ORÐI:
        l_kill = y / i ; Hér kemur stutt regla.
   •  Settu _ þar sem stafinn vantar.
   •  Á eftir = kemur RÉTTA svarið fyrst, svo skástrik og ranga svarið.
   •  Á eftir ; kemur reglan sem birtist þegar búið er að svara.
   •  Settu línuna undir rétta fyrirsögn. Þú mátt líka búa til
      nýjan flokk:  == Nafn á flokki ==

   SVONA BÆTIR ÞÚ VIÐ VILLULEIT (neðst):
        Hún vill [singja|syngja] lag.
   •  Heil málsgrein í EINNI línu, með vitlausa orðinu fremst í
      hornklofanum og því rétta á eftir | strikinu.
   •  Þú mátt bæta við reglu á eftir öðru | striki:
        Hún vill [singja|syngja|Hér kemur regla.] lag.

   Ekki nota táknið ` (öfugt högg) og ekki eyða því sem er fremst
   og aftast.
   ============================================================ */

// Hve margar spurningar koma á undan villuleitinni
const STAFSETNING_FJOLDI = 15;

const STAFSETNING = String.raw`

== n eða nn ==
hér er stei_ = nn / n ; Karlkynsorð fá n í nefnifalli: stein + n = steinn (en: um stein).
blár himi_ = nn / n ; Karlkynsorð sem enda á -inn hafa nn í nefnifalli: himinn (en: um himin).
bjartur morgu_ = nn / n ; Karlkynsorð sem enda á -unn hafa nn í nefnifalli: morgunn (en: um morgun).
stór verslu_ = n / nn ; Kvenkynsorð sem enda á -un hafa eitt n: verslun, skemmtun.
góð skemmtu_ = n / nn ; Kvenkynsorð sem enda á -un hafa eitt n.
kirkja_ er gömul = n / nn ; Kvenkynsorð með greini hafa eitt n í nefnifalli: kirkjan.
frá kirkju_i = nn / n ; Í kvenkyni er nn í þágufalli og eignarfalli eintölu með greini: kirkjunni, kirkjunnar.
um steini_ = nn / n ; Karlkynsorð með greini hafa nn í nefnifalli og þolfalli eintölu: steinninn, um steininn.
jóli_ koma = n / nn ; Hvorugkynsorð í fleirtölu með greini hafa eitt n: jólin, húsin.
til bóka_a = nn / n ; Eignarfall fleirtölu með greini endar alltaf á -nna: bókanna, barnanna.
jakkinn mi_ = nn / n ; Í karlkyni er nn í nefnifalli og þolfalli: minn, þinn, sinn.
bókin mí_ = n / nn ; Á eftir í er eitt n: mín, þín, sín.
til vinkonu mi_ar = nn / n ; Á eftir i er nn: minnar, þinnar, sinnar.
hann var kosi_ = nn / n ; Karlkyn hefur nn í nefnifalli: hann er kosinn.
hún var kosi_ = n / nn ; Kvenkyn hefur eitt n í nefnifalli: hún er kosin.

== y eða i, ý eða í, ey eða ei ==
l_kill = y / i ; y er skrifað þegar skylt orð hefur u, o eða jú: lykill ← lok, lúka.
s_ngja = y / i ; y er skrifað þegar skylt orð hefur u: syngja ← sungu.
k_ssa = y / i ; y er skrifað þegar skylt orð hefur o: kyssa ← koss.
f_lla glasið = y / i ; y er skrifað þegar skylt orð hefur u: fylla ← fullur.
l_sa með vasaljósi = ý / í ; ý er skrifað þegar skylt orð hefur jó: lýsa ← ljós.
margar m_s = ý / í ; ý er skrifað þegar skylt orð hefur ú: mýs ← mús.
ég fl_g = ý / í ; ý er skrifað þegar skylt orð hefur jú: flýg ← fljúga.
b_ta í epli = í / ý ; í er skrifað þegar skylt orð hefur ei eða i: bíta – beit – bitum.
r_ða hesti = í / ý ; í er skrifað þegar skylt orð hefur ei eða i: ríða – reið – riðum.
f_skur = i / y ; Ekkert skylt orð hefur u, o eða jú, svo hér er i.
m_ðja = i / y ; miðja er skylt orðinu miður. Ekkert skylt orð hefur u, o eða jú.
hl_pa kettinum út = ey / ei ; ey er skrifað þegar skylt orð hefur au: hleypa ← hlaupa.
svartur r_kur = ey / ei ; ey er skrifað þegar skylt orð hefur au: reykur ← rauk.
h_tur grautur = ei / ey ; heitur er skylt orðinu hiti. Ekkert skylt orð hefur au, svo hér er ei.
br_ður vegur = ei / ey ; breiður er skylt orðinu breidd. Ekkert skylt orð hefur au, svo hér er ei.

== hv eða kv ==
_ar ertu? = hv / kv ; Spurnarorð byrja á hv: hvar, hver, hvað, hvenær.
_enær koma jólin? = hv / kv ; Spurnarorð byrja á hv: hvar, hver, hvað, hvenær.
_ernig gengur? = hv / kv ; Spurnarorð byrja á hv: hvernig, hvert, hvaða.
_ítur snjór = hv / kv ; Ef enska orðið byrjar á wh er oft hv á íslensku: hvítur – white.
_alur í sjónum = hv / kv ; Ef enska orðið byrjar á wh er oft hv á íslensku: hvalur – whale.
_eiti og sykur = hv / kv ; Ef enska orðið byrjar á wh er oft hv á íslensku: hveiti – wheat.
lítill _olpur = hv / kv ; hvolpur er skrifað með hv. Gamalt enskt orð yfir hvolp er whelp.
_íla sig = hv / kv ; hvíla og hvíld eru skrifuð með hv.
gott _öld = kv / hv ; kvöld er skrifað með kv. Eldri mynd orðsins er kveld.
fallegt _æði = kv / hv ; kvæði er skylt sögninni að kveða, sem byrjar á kv.
jóla_eðja = kv / hv ; kveðja er skylt sögninni að kveða, sem byrjar á kv.
skemmtileg _ikmynd = kv / hv ; kvikmynd er skylt orðinu kvikur (á hreyfingu), sem byrjar á kv.
_eikja á kerti = kv / hv ; kveikja er skylt orðinu kvikna, sem byrjar á kv.
_arta yfir veðrinu = kv / hv ; kvarta og kvörtun eru skrifuð með kv.
vera með _ef = kv / hv ; kvef er skrifað með kv.

== je eða é ==
_g heiti Anna = é / je ; Í íslenskum orðum er nær alltaf skrifað é, þótt við heyrum je.
hefur þú s_ð þetta? = é / je ; Í íslenskum orðum er nær alltaf skrifað é, þótt við heyrum je.
gefðu m_r = é / je ; Fornöfnin mér, þér og sér eru skrifuð með é.
komdu h_r = é / je ; Í íslenskum orðum er nær alltaf skrifað é, þótt við heyrum je.
það er _l úti = é / je ; él (snjókoma í stuttan tíma) er skrifað með é.
hún f_kk gjöf = é / je ; Þátíðin af fá er skrifuð með é: fékk.
hann l_k sér = é / je ; Þátíðin af leika er skrifuð með é: lék.
_ta matinn = é / je ; Í íslenskum orðum er nær alltaf skrifað é, þótt við heyrum je.
hún h_lt á kerti = é / je ; Þátíðin af halda er skrifuð með é: hélt.
góður þ_ttur = é / je ; Í íslenskum orðum er nær alltaf skrifað é, þótt við heyrum je.
stór _ppi = je / é ; jeppi er tökuorð og er skrifað með je.
_sús = Je / É ; Nafnið Jesús er skrifað með je.
námskeið fyrir byr_ndur = je / é ; j er í stofninum (byrja) og -endur er ending: byrj + endur.
kaupendur og sel_ndur = je / é ; j er í stofninum (selja) og -endur er ending: selj + endur.
góðir flyt_ndur = je / é ; j er í stofninum (flytja) og -endur er ending: flytj + endur.

== Stór eða lítill stafur ==
hún er _slendingur = Í / í ; Þjóðaheiti eru skrifuð með stórum staf: Íslendingur, Dani.
við tölum _slensku = í / Í ; Tungumál eru skrifuð með litlum staf: íslenska, enska.
_slenskur hestur = í / Í ; Lýsingarorð af löndum eru skrifuð með litlum staf: íslenskur, danskur.
næsti _ánudagur = m / M ; Vikudagar eru skrifaðir með litlum staf.
byrjun _esember = d / D ; Mánuðir eru skrifaðir með litlum staf.
gleðileg _ól = j / J ; Hátíðir eru skrifaðar með litlum staf: jól, páskar.
um _áskana = p / P ; Hátíðir eru skrifaðar með litlum staf: jól, páskar.
búa í _eykjavík = R / r ; Staðir eru sérnöfn og hafa stóran staf.
ferðast um _vrópu = E / e ; Heimsálfur eru sérnöfn og hafa stóran staf.
_nsk bók = e / E ; Lýsingarorð af löndum eru skrifuð með litlum staf: enskur, íslenskur.
hann er _orðlendingur = N / n ; Heiti á íbúum landshluta eru skrifuð með stórum staf.
_ristin trú = k / K ; Trúarbrögð eru skrifuð með litlum staf: kristni, kristinn.
_rýla býr í helli = G / g ; Grýla er sérnafn og hefur stóran staf.
eyjan _sland = Í / í ; Lönd eru sérnöfn og hafa stóran staf.
vinur minn er _ani = D / d ; Þjóðaheiti eru skrifuð með stórum staf: Dani, Íslendingur.

== Villuleit ==
Á [Aðfangadag|aðfangadag|Hátíðir eru skrifaðar með litlum staf: aðfangadagur, jóladagur.] vaknaði Sóley snemma og leit út um gluggann. [Kvítur|Hvítur|Ef enska orðið byrjar á wh er oft hv á íslensku: hvítur – white.] snjór lá yfir öllu. Hún heyrði mömmu [singja|syngja|y er skrifað þegar skylt orð hefur u: syngja ← sungu.] í eldhúsinu og fann [lyktinna|lyktina|Kvenkynsorð með greini hafa eitt n í þolfalli: lyktina, bókina.] af hangikjöti. „[Jeg|Ég|Í íslenskum orðum er nær alltaf skrifað é, þótt við heyrum je.] hlakka svo til kvöldsins,“ hugsaði hún.
Jólasveinarnir búa hjá [grýlu|Grýlu|Grýla er sérnafn og hefur stóran staf.] og Leppalúða uppi í fjöllum. Þeir koma til byggða einn af öðrum í [Desember|desember|Mánuðir eru skrifaðir með litlum staf.]. Stúfur er minnstur en Gluggagægir er alltaf að [kýkja|kíkja|Ekkert skylt orð hefur u, o eða jú, svo hér er í.] inn um glugga. Kertasníkir kemur síðastur og vill fá [kjerti|kerti|Á eftir k og g er skrifað e en ekki je, þótt við heyrum j: kerti, gefa.]. Börnin setja skó út í glugga á hverju [hvöldi|kvöldi|kvöld er skrifað með kv. Eldri mynd orðsins er kveld.].
Hundurinn okkar heitir Kátur og er af [Íslensku|íslensku|Lýsingarorð af löndum eru skrifuð með litlum staf: íslenskur, danskur.] kyni. Hann var bara lítill [kvolpur|hvolpur|hvolpur er skrifað með hv.] þegar hann kom til okkar. Kátur elskar að leika sér í snjónum og [hleipur|hleypur|ey er skrifað þegar skylt orð hefur au: hleypur ← hlaupa.] um allan garðinn. Eitt kvöldið faldi hann [skóin|skóinn|Karlkynsorð með greini hafa nn í þolfalli eintölu: um skóinn.] hans pabba. Pabbi [fjekk|fékk|Þátíðin af fá er skrifuð með é: fékk.] skóinn ekki aftur fyrr en um vorið.
Á [Laugardaginn|laugardaginn|Vikudagar eru skrifaðir með litlum staf.] fórum við fjölskyldan í sund. Sólin skein og [himininn|himinninn|Nefnifallið er himinn með nn. Svo bætist greinirinn við: himinn + inn.] var alveg heiður. Litla systir mín vildi bara [lyggja|liggja|Ekkert skylt orð hefur u, o eða jú, svo hér er i: liggja – lá – legið.] í heita pottinum. „[Kvenær|Hvenær|Spurnarorð byrja á hv: hvar, hver, hvað, hvenær.] förum við heim?“ spurði pabbi, en enginn [nenti|nennti|nennti er þátíðin af nenna, sem er með nn.] upp úr.

`;
