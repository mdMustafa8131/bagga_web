type Raw = string;

const RAW: Raw[] = [
"milano|Milano|MI|Lombardia|MXP","brescia|Brescia|BS|Lombardia|BGY","bergamo|Bergamo|BG|Lombardia|BGY","como|Como|CO|Lombardia|MXP","cremona|Cremona|CR|Lombardia|LIN","lecco|Lecco|LC|Lombardia|BGY","lodi|Lodi|LO|Lombardia|LIN","mantova|Mantova|MN|Lombardia|VRN","monza-brianza|Monza e Brianza|MB|Lombardia|LIN","pavia|Pavia|PV|Lombardia|LIN","sondrio|Sondrio|SO|Lombardia|BGY","varese|Varese|VA|Lombardia|MXP",
"torino|Torino|TO|Piemonte|TRN","alessandria|Alessandria|AL|Piemonte|GOA","asti|Asti|AT|Piemonte|TRN","biella|Biella|BI|Piemonte|MXP","cuneo|Cuneo|CN|Piemonte|CUF","novara|Novara|NO|Piemonte|MXP","verbano-cusio-ossola|Verbano-Cusio-Ossola|VB|Piemonte|MXP","vercelli|Vercelli|VC|Piemonte|MXP",
"aosta|Aosta|AO|Valle d'Aosta|TRN",
"genova|Genova|GE|Liguria|GOA","imperia|Imperia|IM|Liguria|NCE","la-spezia|La Spezia|SP|Liguria|PSA","savona|Savona|SV|Liguria|GOA",
"bolzano|Bolzano|BZ|Trentino-Alto Adige|VRN","trento|Trento|TN|Trentino-Alto Adige|VRN",
"venezia|Venezia|VE|Veneto|VCE","verona|Verona|VR|Veneto|VRN","padova|Padova|PD|Veneto|VCE","treviso|Treviso|TV|Veneto|TSF","belluno|Belluno|BL|Veneto|TSF","rovigo|Rovigo|RO|Veneto|BLQ","vicenza|Vicenza|VI|Veneto|VRN",
"trieste|Trieste|TS|Friuli Venezia Giulia|TRS","udine|Udine|UD|Friuli Venezia Giulia|TRS","pordenone|Pordenone|PN|Friuli Venezia Giulia|TSF","gorizia|Gorizia|GO|Friuli Venezia Giulia|TRS",
"bologna|Bologna|BO|Emilia-Romagna|BLQ","modena|Modena|MO|Emilia-Romagna|BLQ","reggio-emilia|Reggio Emilia|RE|Emilia-Romagna|BLQ","parma|Parma|PR|Emilia-Romagna|BLQ","ferrara|Ferrara|FE|Emilia-Romagna|BLQ","forli-cesena|Forlì-Cesena|FC|Emilia-Romagna|FRL","piacenza|Piacenza|PC|Emilia-Romagna|LIN","ravenna|Ravenna|RA|Emilia-Romagna|BLQ","rimini|Rimini|RN|Emilia-Romagna|RMN",
"roma|Roma|RM|Lazio|FCO","latina|Latina|LT|Lazio|FCO","frosinone|Frosinone|FR|Lazio|FCO","rieti|Rieti|RI|Lazio|FCO","viterbo|Viterbo|VT|Lazio|FCO",
"firenze|Firenze|FI|Toscana|FLR","prato|Prato|PO|Toscana|FLR","arezzo|Arezzo|AR|Toscana|FLR","grosseto|Grosseto|GR|Toscana|PSA","livorno|Livorno|LI|Toscana|PSA","lucca|Lucca|LU|Toscana|PSA","massa-carrara|Massa-Carrara|MS|Toscana|PSA","pisa|Pisa|PI|Toscana|PSA","pistoia|Pistoia|PT|Toscana|FLR","siena|Siena|SI|Toscana|FLR",
"perugia|Perugia|PG|Umbria|PEG","terni|Terni|TR|Umbria|FCO",
"ancona|Ancona|AN|Marche|AOI","ascoli-piceno|Ascoli Piceno|AP|Marche|PSR","fermo|Fermo|FM|Marche|AOI","macerata|Macerata|MC|Marche|AOI","pesaro-urbino|Pesaro e Urbino|PU|Marche|RMN",
"pescara|Pescara|PE|Abruzzo|PSR","chieti|Chieti|CH|Abruzzo|PSR","laquila|L'Aquila|AQ|Abruzzo|FCO","teramo|Teramo|TE|Abruzzo|PSR",
"campobasso|Campobasso|CB|Molise|NAP","isernia|Isernia|IS|Molise|NAP",
"napoli|Napoli|NA|Campania|NAP","salerno|Salerno|SA|Campania|QSR","caserta|Caserta|CE|Campania|NAP","avellino|Avellino|AV|Campania|NAP","benevento|Benevento|BN|Campania|NAP",
"bari|Bari|BA|Puglia|BRI","barletta-andria-trani|Barletta-Andria-Trani|BT|Puglia|BRI","brindisi|Brindisi|BR|Puglia|BDS","foggia|Foggia|FG|Puglia|FOG","lecce|Lecce|LE|Puglia|BDS","taranto|Taranto|TA|Puglia|BDS",
"matera|Matera|MT|Basilicata|BRI","potenza|Potenza|PZ|Basilicata|NAP",
"catanzaro|Catanzaro|CZ|Calabria|SUF","cosenza|Cosenza|CS|Calabria|SUF","crotone|Crotone|KR|Calabria|CRV","reggio-calabria|Reggio Calabria|RC|Calabria|REG","vibo-valentia|Vibo Valentia|VV|Calabria|SUF",
"palermo|Palermo|PA|Sicilia|PMO","catania|Catania|CT|Sicilia|CTA","agrigento|Agrigento|AG|Sicilia|PMO","caltanissetta|Caltanissetta|CL|Sicilia|CTA","enna|Enna|EN|Sicilia|CTA","messina|Messina|ME|Sicilia|CTA","ragusa|Ragusa|RG|Sicilia|CIY","siracusa|Siracusa|SR|Sicilia|CTA","trapani|Trapani|TP|Sicilia|TPS",
"cagliari|Cagliari|CA|Sardegna|CAG","sassari|Sassari|SS|Sardegna|AHO","nuoro|Nuoro|NU|Sardegna|OLB","oristano|Oristano|OR|Sardegna|CAG","olbia-tempio|Olbia-Tempio|OT|Sardegna|OLB","ogliastra|Ogliastra|OG|Sardegna|CAG","carbonia-iglesias|Carbonia-Iglesias|CI|Sardegna|CAG","sud-sardegna|Sud Sardegna|SU|Sardegna|CAG",
];

const NORTH = new Set(["Lombardia","Piemonte","Valle d'Aosta","Liguria","Veneto","Friuli Venezia Giulia","Trentino-Alto Adige","Emilia-Romagna"]);

export type Province = { slug: string; name: string; sigla: string; region: string; iata: string; office: "Milano" | "Roma" };

export const PROVINCES: Province[] = RAW.map((r) => {
  const [slug, name, sigla, region, iata] = r.split("|") as [string, string, string, string, string];
  return { slug, name, sigla, region, iata, office: NORTH.has(region) ? "Milano" : "Roma" };
});