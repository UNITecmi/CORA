/* Náhuatl (BORRADOR) para Servicios, trámites, Más y Aprender.
   Lo escribió un asistente de IA, NO un hablante: debe revisarlo y corregirlo un hablante del náhuatl de la Huasteca.
   - NAH_TRAM: una entrada por trámite (mismo orden que en index.html): t = título, sum = resumen,
     lleva = lista de "Qué llevar", pasos = paso a paso. Si cambias el número de pasos en español, cambia también aquí.
   Después de editar este archivo, cambia la versión CACHE en sw.js. */
window.NAH_TRAM = {
  curp:{
    t:"CURP",
    sum:"Inin tlapohualli monequi ipan miac amatl. Amo monequi tlaxtlahuiz.",
    lleva:["Motocaitl, tonalli tlacatiliztli ihuan campa otlacat","Motlacatiliztli amatl, tla monequi ticpatlaz"],
    pasos:["Xicalaqui ipan gob.mx/curp ica mocelular.","Tla ticmati mo-CURP, xicihcuilo. Tla amo ticmati, xictoca “Datos Personales”.","Xicihcuilo motocaitl, tahtli itocayo, nantli itocayo, tonalli tlacatiliztli, campa otlacat ihuan oquichtli noso cihuatl. Niman xictoca “Buscar”.","Xictlachia tla cualli mo-datos ihuan xictoca “Descargar pdf”. Xicpia in PDF tlen mo-CURP noso xicchihua ce amatl.","Tla oncah tlahtlacolli ipan motocaitl, xiauh ipan Registro Civil ica motlacatiliztli amatl, ic ticpatlaz."]
  },
  sesion:{
    t:"Xicalaqui ipan Llave MX",
    sum:"Inin tlamantli mitzmachtia quen ticalaquiz ipan mo-cuenta Llave MX ic tiquitta trámites tlen Gobierno de México ipan internet. Tla amo ticpia cuenta, achtopa xicchihua ica in tlamantli ic tlamantli Llave MX.",
    lleva:["Mo-telefono noso mo-correo (inin mo-tocaitl)", "Mo-contraseña ipan Llave MX", "Mo-celular noso mo-correo ic ticcuiz in código"],
    pasos:["Xicalaqui ipan llave.gob.mx (noso xictoca “Iniciar sesión” ipan tlaixpan tlen motrámite). Tla ticpia mo-Llave MX, xicihcuilo mo-telefono noso correo ihuan mo-contraseña, ihuan xictoca “Log In”. Tla amo ticpia, xictoca “Create Account” (tlani) ihuan xicchihua ica in tlamantli ic tlamantli Llave MX. In tlaixpan huelitiz ipan inglés.", "Xicpepena campa ticnequi ticcuiz mo-código: correo electrónico noso SMS (tlahtolli ipan mo-celular). Niman xictoca in casilla “I’m not a robot” ihuan xictoca “Enviar código”.", "Mitzmacazqueh ce código ica 6 tlapohualli, ipan correo noso SMS, quen otiquipepen. Xicihcuilo ipan in cuadros ihuan xictoca “Verificar”. Tla amo hualla, xicchia ma tlami in tlapohualli ihuan xictlatlani occepa.", "Tla ticitta mo-perfil ipan Llave MX, ye otialaquic.", "Ic ticchihuaz ce trámite, xictoca “Trámites”, ipan in tlacpac. Tla ticmati in tlaixpan tlen motrámite (ipan acta: gob.mx/actas), huelitiz xihualla occepa ipan."]
  },
  acta:{
    t:"Tlacatiliztli amatl",
    sum:"Inin amatl quihtoa quen timitzmati. Monequi ipan tlamachtiloyan, INE ihuan pahtiliztli.",
    lleva:["Mo-cuenta ipan Llave MX","Mo-CURP noso in tlahtolli ipan tlacatiliztli amatl: motocaitl, tonalli ihuan campa otitlacat","Tlaxtlahuiliztli ipan internet","Notoca amatl, tla tiyauh ipan tlahtocacalli"],
    pasos:["Xicalaqui ipan gob.mx/actas.", "Xictoca “Iniciar sesión” (Llave MX), ipan in tlacpac, ihuan xicalaqui. Tla amo ticmati quen, xiquitta in tlamantli ic tlamantli ic iniciar sesión. Tla amo ticpia mo-Llave MX, achtopa xicchihua ica in tlamantli ic tlamantli Llave MX.", "Xihualla occepa ipan gob.mx/actas, xicpepena “Acta de nacimiento en línea” ihuan xictoca “Ver detalle”.", "Xictlachia in tlen monequi ihuan in tlamantli (ipan “Tlen tiquitquiz”). Niman xictoca “Iniciar trámite”.", "Mitztlatlanizqueh ic xicnextia ca tlacatl ti. Xictoca in casilla “I am human”.", "Xictemo motlacatiliztli amatl ica mo-CURP noso motocaitl.", "Xictlachia tla cualli motocaitl, tahtli itocayo, nantli itocayo ihuan tonalli.", "Xicquixti noso xicchihua in amatl tlen cenca melahuac. Tlaxtlahuiliztli amo ce ipan nochi tlalli.", "Tla amo ticahci, xiauh ipan Registro Civil ipan motlal."]
  },
  reg:{
    t:"Xicihcuilo ce conetl",
    sum:"In tlacatiliztli ihcuiliztli ihuan achtopa amatl amo tlaxtlahuiloh.",
    lleva:["Tlacatiliztli amatl tlen quimaca in cocoxcalli, pahtiloyan noso temixihuitiani","Notoca amatl inan ihuan itah","Tlacatiliztli amatl inan ihuan itah","Nezcalilmeh, tla quinequi in Registro Civil"],
    pasos:["Xictlatlani in tlacatiliztli amatl campa otlacat in conetl.","Xicnechico in amatl inan ihuan itah.","Xiauh ipan Registro Civil.","Xictlachia tla cualli ihcuilolli in tocaitl ihuan xictlatlani ce amatl."]
  },
  ine:{
    t:"Notoca amatl (INE)",
    sum:"Inin amatl quihtoa quen timitzmati ipan Mexihco. Amo tlaxtlahuiloh ihuan monequi cita.",
    lleva:["Motlacatiliztli amatl achtopa","CURP ipan amatl","Amatl campa tinemi, amo huehueya ei metztli","Ce amatl ica moixiptli, tla ticpia"],
    pasos:["Xicchihua mo-cita ipan ine.mx noso ipan INE Móvil.","Xicpepena in módulo tlen ahcihtoc ihuan in tonalli.","Xihualla ipan in tonalli ihuan xicmama mo-amatl tlen achtopa.","Mitzcuiliah moixiptli ihuan mahpilmeh. Xicpia in amatl.","Xictlachia mo-datos achtopa tiquizaz, ihuan xiccui motlapepenaliztli amatl ipan in tonalli."]
  },
  salud:{
    t:"Pahtiliztli amo ica seguro",
    sum:"Tla amo ticpia IMSS noso ISSSTE, huel timopahtiz ipan pahtiloyan ihuan cocoxcalli tlen tlahtocayotl.",
    lleva:["INE noso notoca amatl","CURP","Amatl campa tinemi","Mopahtiliztli amatl, tla ticpia"],
    pasos:["Xiauh ipan pahtiloyan tlen ahcihtoc ipan mochan.","Xictlatlani ma mitzihcuilocan quen cocoxqui, ihuan xictlatlani ica IMSS-Bienestar.","Xictlatlani quemman quitta ticitl ihuan quen ticchihuaz cita.","Xicpia mo-expediente noso mo-tlapohualli quen cocoxqui."]
  },
  vac:{
    t:"Pahtiliztli amatl ica vacunas",
    sum:"Ipan inin amatl ihcuiloa vacunas ic piltontli ihuan huehuehtin. Vacunas tlen achtopa amo tlaxtlahuiloh ipan pahtiloyan.",
    lleva:["CURP noso motlacatiliztli amatl","Mo-cartilla tlen achtopa, tla ticpia"],
    pasos:["Xiauh ipan pahtiloyan ica mo-amatl.","Xictlatlani tlen vacunas monequi.","Xictlatlani ma quihcuilocan cecen vacuna ipan amatl.","Xictlatlani quemman occeppa."]
  },
  imss:{
    t:"NSS tlapohualli (IMSS)",
    sum:"Tla tiquitzqui ica seguro, monequi mo-NSS ic timopahtiz ipan IMSS. In pasos ipan internet huel mopatlah.",
    lleva:["CURP","Correo tlen ticchihua","INE noso notoca amatl, tla tiyauh ipan oficina"],
    pasos:["Xicalaqui ipan imss.gob.mx. Tla mitzcuilia motocaitl ihuan contraseña, achtopa xicihcuilo: xicchihua mo-cuenta ica mo-CURP ihuan mo-correo.","Xicmelahua mo-correo ihuan quemman xicalaqui ica motocaitl ihuan contraseña.","Xictemo “Asignación o localización de NSS” ihuan xicihcuilo mo-CURP.","Xicpia noso xicchihua ce amatl ica mo-NSS.","Tla amo huel ticchihua ipan internet, xiauh ipan mopahtiloyan IMSS ica mo-CURP ihuan notoca amatl.","Xictlatlani campa tipahtiloh ipan Unidad de Medicina Familiar."]
  },
  predial:{
    t:"Tlalli tlaxtlahuiliztli (predial)",
    sum:"In predial ce xihuitl tlaxtlahuiliztli ipan altepetl ic mochan noso motlal. Cecen altepetl quipia itonalmeh ihuan tlaxtlahuiliztli. CORA amo quitlaxtlahua: mitzpalehuia ihuan mitzhuica ipan oficina.",
    lleva:["Mo-recibo tlen xihuitl achtopa (nican ihcuilihtoc in clave catastral)","Campa mochan noso motlal","Notoca amatl, tla ticchihua ipan oficina","Mo-escritura noso mo-contrato, zan tla amo ticpia recibo"],
    pasos:["Xicpia mo-recibo tlen xihuitl achtopa. Nican oncah mo-clave catastral. Tla amo ticpia, xicpia campa mochan noso motlal.","Ipan mocelular xicpehua Google ihuan xicihcuilo: predial, itocaitl moaltepeuh ihuan motlal. Quen: predial Xilitla San Luis Potosí.","Xicpepena in sitio tlen tzonquiza ipan .gob.mx ihuan quihtoa itocaitl moaltepeuh. Amo xicpepena tlapialoyan tlen quitlaxtlahua achitzin.","Ipan sitio xictemo inin tlahtolmeh: Tesorería, Predial, Pagos en línea noso Trámites y servicios. Tesorería in tlahtocacalli tlen quitlaxtlahua in predial.","Tla amo oncah sitio noso amo ticahci tlaxtlahuiliztli ipan internet, xiauh ipan Tesorería ipan Palacio municipal (xicmati ica in botón 📍 tlan).","Tla ticnequi ticahcitiz sitio ica INAFED: xicalaqui ipan gob.mx/inafed, xictemo Enciclopedia de los Municipios (noso Sistema Nacional de Información Municipal), xicpepena motlal ihuan quemman moaltepeuh. Tla oncah enlace ipan igobierno, xicchihua. Tla amo, xicchihua in tlamantli 2.","Xictlatlani quexquich ticpia ica mo-clave catastral noso campa mochan. Xictlatlani tla oncah descuento (achtopa tlaxtlahuiliztli, huehuehtin noso occequin) ihuan ica quemman.","Xictlaxtlahua ipan internet, ipan caja de Tesorería noso campa quicuilia moaltepeuh. Xicpia mo-comprobante: inin quihtoa otitlaxtlahuac."]
  },
  agua:{
    t:"Atl: tlaxtlahuiliztli, contrato noso tlapohualli",
    sum:"In atl quimaca in organismo moaltepeuh. Nican ticchihua mo-recibo, ticpehua ce contrato noso ticnotza tla oncah atl tlen quiza.",
    lleva:["Mo-recibo atl tlen achtopa noso mo-tlapohualli de contrato noso cuenta","Notoca amatl","Ic contrato yancuic: amatl ic motlal noso campa tinemi (xictlatlani campa quicuilia)","Ic atl tlen quiza: ohtli, tlapohualli ihuan colonia campa oncah"],
    pasos:["Xictemo in organismo atl moaltepeuh: xictlatlani ipan ayuntamiento noso xicmati ica in botón 📍 tlan. CONAGUA in tlahtocayotl ipan nochi Mexihco; in tlaxtlahuiliztli ihuan contratos ipan moaltepeuh.","Ic ticchihuaz tlaxtlahuiliztli: xicmati mo-tlapohualli ipan internet noso ipan caja de organismo.","Ic contrato yancuic: xictlatlani tlen monequi ihuan quexquich ipan ventanilla.","Ic atl tlen quiza noso amo oncah atl: xicnotza ica campa oncah ihuan xictlatlani mo-tlapohualli de reporte.","Tla mo-recibo quipia tlaxtlahuiliztli tlen amo ticmati, xictlatlani ma mitzmachtican ipan ventanilla ihuan xicpia mo-folio."]
  },
  justicia:{
    t:"Fiscalía ihuan juzgados",
    sum:"In Fiscalía quicui in denuncia tla oncah tlahtlacolli noso mitzcocoh. In juzgados quimelahuah tlamantli ic ley. Ipan proceso huel ticnequiz ce tlahtolcuepani ipan motlahtol. CORA amo quimaca asesoría legal.",
    lleva:["Notoca amatl (tla amo ticpia, xictlatlani tlen occe amatl quicuilia)","Tlen mochiuh: tlen, quemman, campa ihuan aquin","Tlen ticpia ic nezcalilli: ixiptli, tlahtolli, recibo noso amatl","Itocaitl in nezcalilmeh, tla oncah"],
    pasos:["Tla oncah ohuihcayotl axcan, xicnotza 911. Ic denuncia amo tocaitl, xicnotza 089.","Xictemo in Fiscalía motlal ica in botón 📍 tlan. Tla ce tlahtlacolli ipan Mexihco nochi, xicalaqui ipan sitio FGR. Denuncia amo tlaxtlahuiloh.","Xictlatlani ce tlahtolcuepani ipan motlahtol, tla monequi.","Xicpohua tlen mochiuh ica yohuiyan ihuan ipan tlamantli. Xictlatlani ma quihcuilocan quen ticmatoa.","Xictlatlani ce copia ipan denuncia ihuan mo-folio. Xicpia.","Tla motlamantli ipan juzgado, xictlatlani tlapalehuiliztli ipan Defensoría Pública (amo tlaxtlahuiloh) noso ipan juzgado."]
  },
  llave:{
    t:"Llave MX (cuenta tlen gobierno)",
    sum:"Inin cuenta amo tlaxtlahuiloh. Ica ce tocaitl ihuan contraseña tiquitta miac trámites tlen Gobierno de México ipan internet. Cequintin trámites ihuan becas quitlatlani. Amo monequi ipan trámites tlen tiyauh ipan oficina.",
    lleva:["Mo-CURP tlen cualli","Ce celular ica tlapohualli tlen oncah","Ce correo tlen ticchihua","Mo-código postal ihuan colonia campa tinemi"],
    pasos:["Crear in cuenta amo tlaxtlahuiloh. Amo xictlaxtlahua aquin.","Xicalaqui ipan llave.gob.mx ihuan xicpohua “Crear cuenta”.","Xicihcuilo mo-CURP. Xictlali in cuadro “Términos y Condiciones” ihuan in cuadro “No soy un robot”.","Xictlachia tla cualli mo-datos. Xicchihua mo-código postal, colonia noso calpolli ihuan campa tinemi.","Xicihcuilo mo-celular ihuan mo-correo. Mitzhuicaz ce código ic ticmelahuaz cecen.","Xicchihua ce contraseña ica 8 letras noso tlapohualli, ica ce letra huei, ce letra tepiton ihuan ce tlapohualli. Xicihcuilo ipan ce cualli tlalli ihuan amo xicmaca occe.","Xicpia mo-usuario ihuan contraseña. Tla ticpia cuenta, amo xicchihua occe: ce cuenta ica ce tlacatl. Xicpehua in opción ic ticcuepaz."]
  }
};
