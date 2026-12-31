/* Nederlands Voedingsstoffenbestand, NEVO-online versie 2025/9.0, Rijksinstituut voor Volksgezondheid en Milieu (RIVM). Licentie: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/deed.nl
   Selectie van kolommen per 100 g of ml, zout berekend uit natrium, soort toegevoegd:
   code|naam|synoniem|kcal|eiwit|verzadigd vet|zout|vezel|vrije suikers|alcohol|telt als */
const NEVO_DATA=`1|Aardappelen rauw||88|2|0|0.005|1.8|||
2|Aardappelen nieuwe rauw||88|2|0|0.005|1.8|||
3|Aardappelen oude rauw||88|2|0|0.005|1.8|||
4|Pasta witte rauw|Macaroni/spaghetti/tagliatelle/noedels/mie/vermicelli witte onbereid|356|12.3|0.2|0.005|3|0||
5|Rijst witte rauw|Witte rijst onbereid|352|7|0.2|0.005|1.3|0||
7|Andijvie rauw||16|1.5|0|0.072|1.7|0||groente
8|Andijvie gekookt||22|1.4|0.1|0.013|1.7|0||groente
9|Asperge witte rauw||22|1|0.1|0.003|1.7|0||groente
10|Aubergine rauw||20|1|0|0.005|2|||groente
11|Aubergine gekookt||21|1|0|0.025|2.5|0||groente
12|Biet rode rauw|Rode bieten rauw/Kroten rauw|38|1.7|0|0.175|2.9|0||groente
13|Selderij bleek- gekookt|Bleekselderij gekookt|14|1|0|0.15|1.1|0||groente
14|Kool bloem- rauw|Bloemkool rauw|25|1.9|0|0.02|2.2|0||groente
15|Kool bloem- gekookt|Bloemkool gekookt|22|1.8|0.1|0.025|2.3|0||groente
16|Kool boeren- gekookt|Boerenkool gekookt|33|2.7|0.3|0.015|3.5|0||groente
17|Cantharel rauw||16|1.8|0|0.013|2.5|||groente
18|Cantharel gekookt||20|1.8|0|0.013|2.5|0||groente
19|Champignon rauw||18|2.3|0.1|0.013|1.5|0||groente
20|Champignon gekookt||21|3.8|0.1|0.013|1.1|0||groente
21|Kool Chinese rauw||17|1|0|0.025|2.5|0||groente
22|Kool Chinese gekookt||17|1|0|0.025|2.5|0||groente
23|Doperwten rauw||65|4|0|0.025|4.7|||groente
24|Kool groene rauw|Kool savooie rauw|36|2.4|0|0.018|4.1|||groente
25|Kool groene gekookt|Kool savooie gekookt|21|1.5|0|0.013|2.2|0||groente
26|Selderij knol- gekookt|Knolselderij gekookt|38|2|0|0.2|4.9|0||groente
27|Komkommer z schil rauw||15|0.6|0.1|0.005|0.3|0||groente
28|Komkommer gekookt||17|1|0|0.013|0.3|0||groente
29|Koolraap gekookt||33|0.7|0|0.01|3|0||groente
30|Koolrabi gekookt||31|2|0|0.025|2|0||groente
31|Paprika groene rauw|Paprika groen rauw|19|0.8|0|0|2.5|0||groente
32|Paprika groene gekookt|Paprika groen gekookt|17|0.6|0|0.005|2.2|0||groente
33|Rozijnen gedroogd||325|3.1|0.1|0.062|3.7|0||
35|Peultjes rauw||33|2|0|0.013|2.5|||groente
36|Postelein gekookt||13|1|0|0.075|2.5|0||groente
37|Prei gekookt||22|1.1|0.1|0.007|2.3|0||groente
38|Raapstelen rauw||17|2|0|0.1|2.3|0||groente
39|Raapstelen gekookt||17|2|0|0.072|2.3|0||groente
40|Rabarber rauw||23|1|0|0.013|1.8|0||groente
41|Kool rode rauw||27|2|0|0.022|3.6|0||groente
42|Kool rode gekookt||23|1.3|0|0.022|2.9|0||groente
45|Schorseneren rauw||76|1|0.2|0.013|1.7|||groente
46|Sla krop- rauw|Kropsla/botersla rauw|13|1.4|0.1|0.02|1.2|0||groente
47|Sla krop- gekookt|Kropsla/botersla gekookt|22|2|0.1|0.037|1.2|0||groente
48|Snijbiet gekookt||29|3|0|0.5|2.5|0||groente
49|Bonen snij- rauw|Snijbonen rauw|22|1.9|0|0.01|2.7|||groente
50|Bonen sperzie- rauw|Sperziebonen/haricots verts rauw|25|2.3|0.1|0.007|3.6|0||groente
51|Spinazie rauw||26|3.2|0.1|0.033|2|0||groente
52|Spinazie gekookt||25|2.9|0.1|0.037|1.4|0||groente
53|Kool spits- rauw|Spitskool rauw|42|3|0.2|0.025|2.5|0||groente
54|Kool spits- gekookt|Spitskool gekookt|21|1.1|0.1|0.025|2.5|0||groente
55|Spruitjes gekookt||47|2.3|0.1|0.018|4.5|0||groente
57|Mais suiker- gekookt|Suikermais gekookt|74|2.5|0.2|0.003|2.5|0||groente
58|Tauge rauw||25|2.2|0|0.015|1.2|0||groente
59|Tauge gekookt||17|1.8|0|0.013|1.2|0||groente
60|Tomaat gewoon rauw|Tomaten gewoon rauw|20|0.7|0.1|0.005|1.3|0||groente
61|Tomaat gewoon gekookt|Tomaten gewoon gekookt|23|0.7|0.1|0.005|1.3|0||groente
62|Bonen tuin- rauw|Tuinbonen rauw|51|5|0|0.013|7.3|||groente
63|Ui rauw|Uien rauw|37|1.3|0.1|0.01|2.7|0||groente
64|Ui gekookt|Uien gekookt|35|1|0.1|0.005|2.2|0||groente
65|Sla veld- rauw|Veldsla rauw|18|2.6|0.1|0.013|1.7|0||groente
67|Witlof rauw|Brussels lof rauw|19|1.3|0|0.005|1.2|0||groente
68|Witlof gekookt|Brussels lof gekookt|16|1.2|0|0.007|1.1|0||groente
69|Kool witte rauw||30|2|0|0.02|2.8|0||groente
70|Kool witte gekookt||16|0.9|0|0.037|2.8|0||groente
71|Wortel rauw gem||32|0.8|0.1|0.07|2.8|0||groente
72|Wortel gekookt gem||32|0.7|0.1|0.065|2.9|0||groente
73|Kool zuur- rauw|Zuurkool rauw|13|1.1|0|1.5|3.2|0||groente
74|Kool zuur- gekookt|Zuurkool gekookt|14|0.9|0|0.723|3.2|0||groente
75|Groente soep- rauw|Soepgroente rauw|32|1.5|0|0.065|3.2|||groente
80|Bloem rijste-|Rijstebloem|369|6.2|0.1|0.013|2|0||
83|Ei kippen- rauw gem|Kippeneieren rauw|132|12.3|3.1|0.383|0|0||
84|Ei kippen- gekookt gem|Kippeneieren gekookt|128|12.3|2.9|0.372|0|0||
85|Eidooier kippen- rauw|Kippeneidooier rauw|361|16.7|10.7|0.1|0|0||
86|Eidooier kippen- gekookt|Kippeneidooier gekookt|361|16|10.8|0.125|0|0||
87|Eipoeder kippen-|Kippeneipoeder|574|46|13.8|1.25|0|||
95|Paardenvlees rauw||99|22.4|0.3|0.125|0|0||
99|Schapenvlees >10 g vet rauw gem||293|17|11.9|0.25|0|||
105|Kalfshersenen rauw||108|9|1.5|0.375|0|||
106|Eend m vel rauw||388|13.1|10.3|0.182|0|0||
107|Haas rauw||115|22|1|0.125|0|0||
108|Kip m vel rauw||218|18.3|4.7|0.185|0|0||
109|Konijn tam rauw||174|21|3.2|0.125|0|0||
110|Konijn wild rauw||125|20|1.6|0.125|0|||
111|Mosselen gekookt||125|17.2|1|0.968|0|0||
112|Paling rauw||372|14|8.6|0.212|0|0||
113|Haring pan- rauw|Panharing rauw|199|16|3.3|0.2|0|0||
114|Vis mager 0-5 g vet gem rauw||92|19.7|0.3|0.23|0|0||
116|Vis vet >5 g vet gem rauw||242|17.2|4.5|0.503|0|0||
117|Bonen witte/bruine gedroogd|Bruine bonen/ witte bonen gedroogd|314|20.1|0.4|0.005|18.1|||
118|Erwten groene gedroogd||315|21|0.7|0.025|20.4|||
119|Kapucijners gedroogd||305|20|0.2|0.025|19.9|||
120|Linzen groene en bruine gedroogd||306|21|0.3|0.013|18|||
121|Aardappelpuree vers bereid m halfvolle melk en margarine||83|2.2|0.8|0.052|1.2|||
122|Chips gem||538|6.3|8.4|1.323|4|1.2||
124|Radijs rauw||22|1|0|0.062|0.9|0||groente
125|Rammenas rauw||30|2|0|0.125|1|||groente
126|Sterkers rauw|Tuinkers rauw|15|2|0|0.2|3.3|0||groente
127|Rauwkost gem||20|0.9|0.1|0.02|1.3|0||groente
128|Peterselie vers||37|4|0.1|0.062|5|||
130|Asperge witte blik/glas||17|1.4|0.1|0.775|1.2|0||groente
131|Augurk zuur|Zure bom|10|1|0|0.875|0.9|||groente
132|Augurk zoetzuur||27|0.8|0|1|0.9|4.3||
133|Champignon blik/glas||19|2.2|0.1|0.682|2.3|0||groente
134|Doperwten middelfijn blik/glas||94|5|0.4|0.625|4.5|||groente
135|Doperwten zeer fijn/extra fijn blik/glas||78|5.6|0.3|0.338|4.5|0||groente
136|Doperwten m wortelen blik/glas||56|3.4|0.1|0.365|4.8|0||groente
137|Olijven groen in water blik/glas|Groene olijven|113|0.9|1.6|4.268|4|0||fruit
138|Bonen snij- blik/glas|Snijbonen blik/glas|20|1.1|0.1|0.39|2.1|0||groente
139|Bonen sperzie- blik/glas|Sperziebonen/haricots verts blik/glas|26|1.6|0.1|0.405|2.6|0||groente
140|Spinazie blik/glas||31|3.2|0.1|0.28|3|0||groente
141|Puree tomaten- geconcentreerd blik|Tomatenpuree geconcentreerd|87|4.5|0|0.672|3.7|0||
142|Bonen tuin- blik/glas|Tuinbonen blik/glas|73|5.8|0.1|0.325|5.3|0||groente
143|Wortel blik/glas||29|0.7|0|0.383|1.8|0||groente
144|Ui zilver- zoetzuur glas|Zilveruitjes zoetzuur glas|34|0.6|0|0.838|1.4|4.8||
145|Kool rode blik/glas||40|0.8|0|0.562|2|4.5||groente
146|Spinazie diepvries gekookt||24|2.3|0|0.062|2.4|0||groente
147|Appel z schil gem||55|0.2|0|0.003|1.6|0||fruit
148|Aardbeien||29|0.7|0|0.007|1.1|0||fruit
149|Abrikozen m schil||44|0.9|0|0|1.7|0||fruit
150|Ananas||54|0.5|0|0|1.6|0||fruit
151|Banaan|Bananen|92|1.1|0.1|0|1.9|0||fruit
152|Bessen blauwe|Blauwe bessen|52|0.7|0|0.003|2.4|0||fruit
153|Bessen rode|Aalbessen|36|1.1|0|0.005|3.4|0||fruit
154|Bessen zwarte|Zwarte bessen|53|0.9|0|0.005|3.6|0||fruit
155|Bessen bos-|Bosbessen|30|0.6|0|0.003|1.8|0||fruit
156|Bessen vossen-|Vossenbessen/rode bosbessen|57|0.8|0.1|0.005|3.7|||fruit
157|Bramen|Braam|37|0.9|0|0.005|3.1|0||fruit
158|Citroen||36|0.8|0.1|0.003|2|0||fruit
159|Cranberry vers|Veenbessen vers/cranberries vers|24|0.4|0|0.003|3.6|0||fruit
160|Druiven m schil gem|Druif m schil gem|78|0.6|0.1|0.007|1.8|0||fruit
161|Frambozen|Framboos|37|1.4|0|0.007|2.5|0||fruit
162|Grapefruit||37|0.9|0|0.003|1.4|0||fruit
163|Kersen zoete||57|0.9|0.1|0.003|0.9|0||fruit
164|Bessen kruis-|Kruisbessen|49|0.9|0|0.007|2.4|0||fruit
165|Mandarijn||46|0.7|0|0.003|0.9|0||fruit
166|Meloen net-|Galiameloen/netmeloen|27|0.5|0|0.037|0.4|0||fruit
167|Kersen zure|Morellen/krieken|52|1|0|0.003|2.1|||fruit
168|Peer z schil|Peren z schil|53|0.3|0|0.003|1.6|0||fruit
169|Perzik z schil||41|1|0|0|1.4|0||fruit
170|Pruimen m schil|Pruim m schil|40|0.8|0|0|2.2|0||fruit
171|Sinaasappel||48|0.8|0.2|0.003|2|0||fruit
172|Fruit vers citrus- gem|Citrusfruit gemiddeld|48|0.8|0.1|0.003|1.4|0||fruit
173|Fruit vers excl citrus- gem||63|0.7|0|0.003|1.8|0||fruit
174|Aardbeien op siroop blik/glas||71|0.5|0|0.022|0.9|||
175|Abrikozen gedroogd||285|5|0|0.062|14.4|0||
176|Abrikozen op siroop blik/glas||69|0.4|0|0.025|1.2|5.8||
177|Ananas op siroop blik/glas||69|0.3|0|0.01|1|4.5||
178|Appeltjes gedroogd||292|2|0.1|0.025|9.6|0||
179|Appelmoes blik/glas|Appelcompote blik/glas|76|0.2|0|0.025|1.9|7.2||fruit
180|Bessen bos- op siroop blik/glas|Bosbessen op siroop|66|0.3|0|0|1|4.8||
181|Dadels gedroogd|Gedroogde dadels|305|2|0|0.025|7.5|0||
182|Frambozen op siroop blik/glas|Framboos op siroop blik/glas|71|0.5|0|0.01|1.5|5.2||
183|Fruitcocktail op siroop blik/glas||75|0.4|0|0.007|2|7||
184|Kersen op siroop blik/glas||63|0.6|0.1|0|0.5|3.8||
185|Krenten gedroogd||326|2|0|0.037|9|0||
186|Mandarijnen op siroop blik/glas||59|0.5|0|0.015|0.3|3.7||
187|Peren gedroogd|Peer gedroogd|287|2|0|0.025|9.6|0||
188|Peren op siroop blik/glas|Peer op siroop blik/glas|64|0.3|0|0.007|2|4.4||
189|Perziken op siroop blik/glas||62|0.4|0|0.01|1|3.7||
190|Pruimen gedroogd|Pruim gedroogd|199|1.6|0.1|0.007|5.1|0||
191|Pruimen op siroop blik/glas|Pruim op siroop blik/glas|65|0.3|0|0.015|1|5.2||
192|Tuttifrutti gedroogd||256|2.7|0.1|0.028|9|0||
193|Vijgen gedroogd||259|3.3|0.1|0.025|9.8|0||
194|Vruchten op siroop gem blik/glas||65|0.3|0|0.007|1.5|4.4||
195|Babyvoeding fruit 8 mnd|Olvarit e.d. fruithapje/moes/puree 8 mnd|74|0.6|0|0.058|1.2|0||fruit
196|Kapucijners blik/glas||108|7.1|0.1|0.283|6.5|0||peul
197|Bonen witte in tomatensaus blik/glas|Witte bonen in tomatensaus|101|5.7|0.1|0.615|6.1|||peul
198|Noten amandelen z vliesje ongezouten|Amandelschaafsel|631|21.7|3.7|0.013|7|0||
199|Noten cashew- ongezouten|Cashewnoten ongezouten|615|21.2|8.4|0.025|3.8|0||
200|Noten hazel- ongezouten|Hazelnoten ongezouten|670|16.4|4.6|0.003|9|0||
201|Kastanje rauw||189|4|0.5|0.013|4.1|0||
202|Kokosnootvlees|Cocosnoot/Klapper|406|4|30.5|0.062|9|0||fruit
203|Noten para- ongezouten|Paranoten ongezouten|687|14.3|16.1|0.003|7.5|0||
204|Pinda's ongezouten|Aardnoten ongezouten|627|25.2|7.5|0|6.8|0||
205|Studentenhaver|Gemengde noten met rozijnen|496|11|4.7|0.033|5.6|0||
206|Noten wal- ongezouten|Walnoten ongezouten|706|15.9|6.8|0|4.6|0||
207|Noten gemengd ongezouten||658|18.1|6.4|0.01|6.7|0||
208|Meel boekweit-|Boekweitmeel|344|12.8|0.6|0|4.7|0||
209|Ontbijtproduct Cornflakes Kellogg's|Ontbijtgranen cornflakes Kellogg's|378|7|0.2|1.1|3|6.9||
210|Custardpoeder||352|0.4|0.1|1.2|0|0||
212|Gort parel- rauw|Parelgort/parelgerst onbereid|335|9.1|0.3|0.005|13.4|0||
213|Vlokken haver-|Havermout/Mout haver-/Havervlokken|366|12.8|1|0.005|11.1|0||
215|Maizena|Maiszetmeel|354|0.3|0|0.033|0.8|0||
216|Puddingpoeder voor kookpudding||374|0.2|0|0.55|0.4|52||
217|Bloem rogge-|Roggebloem|332|5.8|0.2|0|11|0||
218|Meel rogge-|Roggemeel|314|9.1|0.2|0|19|0||
219|Tapioca parels droog||354|0.2|0|0.003|0.9|0||
220|Bloem tarwe-|Tarwebloem/patentbloem|345|10.2|0.2|0.003|4.2|0||
222|Meel tarwe- volkoren|Volkorenmeel tarwe-/Volkoren tarwemeel|344|11.6|0.3|0.003|10.4|0||
223|Bindmiddel gem||344|9.8|0.2|0.003|4|0||
224|Ontbijtproduct Olvarit pap fijne granen 6+ mnd|Ontbijtgranen Olvarit pap fijne granen 6+ mnd|367|12.4|0.3|0.01|10|0||
225|Volkoren graanontbijt|Ontbijtgranen Brinta/Ontbijtproduct Brinta|349|14|0.3|0.52|10|0||
226|Aardappelzetmeel|Zetmeel aardappel-|327|0.3|0|0.01|0|0||
227|Beschuit naturel||408|14.1|0.9|0.508|2.8|11.6||
228|Cracker cream-|Creamcracker|448|9.1|7.1|1.032|3|0||
229|Knackebrod gem|Cracker knackebrod gem|376|11.6|0.9|1.03|12.7|1.5||
230|Tarwebroodje wit zacht|Puntje/kadetje/bolletje/zacht broodje wit|262|9.7|0.7|1.078|3.7|0||
231|Kiemen tarwe-|Tarwekiemen|346|29.2|1.9|0.018|16.3|0||
232|Broodje koffie-|Koffiebroodje|349|5.8|4.7|0.75|2.7|18.2||
233|Tarwekrentenbrood wit|Krentenbrood wit|273|7.8|0.8|0.885|3.3|0||
234|Biscuit baby- Liga Baby 6-12 mnd||394|6.5|0.5|0.535|2.9|22||
235|Biscuit dreumes- Liga Kind 12-36 mnd||411|8.5|0.7|0.4|4.2|23||
236|Tarwebrood bruin|Bruinbrood|239|9.9|0.4|1.015|4.9|0||
238|Cracker Matzes|Teacracker matzes|376|11|0.3|0.005|4|0||
240|Koek ontbijt-|Ontbijtkoek/Peperkoek/Snijkoek|308|3|0.2|0.58|3.6|34.8||
241|Tarwebrood wit melk|Witbrood melk/Melkbrood wit|257|9.6|0.9|1.02|2.6|0||
242|Roggebrood volkoren|Donker/fries roggebrood|193|5.6|0.2|0.733|8.3|0||
243|Roggetarwebrood bruin|Licht/brabants/limburgs roggebrood|233|8.2|0.3|0.878|7.7|0||
244|Tarwerozijnenbrood wit|Rozijnenbrood wit|272|7.7|0.9|0.868|4|0||
246|Tarwebrood volkoren gem v fijn en grof|Volkorenbrood gem v fijn en grof|235|11.1|0.5|0.958|6.7|0||
248|Tarwebrood wit water|Witbrood water|248|9|0.3|1.02|2.6|0||
249|Tarwemoutbrood bruin|Moutbrood bruin Tarvo|249|9.4|0.5|0.98|4|0||
250|Broodje amandel- (v bladerdeeg)|Amandelbroodje|393|6.9|6.1|0.517|2|22.8||
251|Taart appel- v zandtaartdeeg z roomboter|Appeltaart z roomboter/Appelgebak z roomboter|226|3.4|3.8|0.283|1.6|10.3||
252|Biscuit|Mariakoekje/kaakje|437|7.6|5.1|1.005|2.5|18.6||
253|Cake z roomboter||397|5.6|9.3|1.032|1|25.1||
254|Koek eier-|Eierkoek|307|5.9|0.4|0.225|1.6|37||
255|Taart slagroom-|Slagroomtaart/slagroomgebak|316|4.6|11.6|0.15|0.8|18.2||
256|Taart creme au beurre-|Mokkataart/Mokkagebak|431|3.6|16.9|0.217|0.4|35.4||
257|Koek gevulde gem|Pencee/kano/rondo/gevuld heertje|411|6.4|6.9|0.375|2|31.2||
258|Koekje gem||475|5.7|8.9|0.705|2.6|30.5||
259|Kokosmakronen||455|4|16.1|0.138|5.9|52.5||
260|Lange vingers||402|7.2|1.4|0.173|1|53.1||
261|Speculaas gem||469|5|9.9|0.878|3|27.5||
262|Sprits m roomboter||493|4.8|18.8|0.413|1.7|21.2||
263|Biscuit tarwe-/volkoren-|Volkorenbiscuit/tarwebiscuit|459|7.8|6.9|0.845|5.5|21.6||
264|Biscuit zoute|Tuc e.d. zout koekje|472|8.1|4.4|2.23|2.6|3.6||
265|Bladerdeeg z roomboter, bereid||499|7.9|5.9|1.568|1.8|0||
266|Broodje saucijzen-|Saucijzenbroodje bladerdeegbasis|356|7.2|10.8|1.562|1.4|0||
267|Pepsels|Zoute sticks/stokjes|382|11.9|1.1|4.15|4.2|0||
269|Kroepoek naturel||516|3.5|3|2.46|1|7.5||
270|Melk rauwe||71|3.4|2.9|0.098|0|0||vocht
271|Melk koffie- Becel|Koffiemelk Becel|112|7.1|0.5|0.31|0|0||vocht
272|Melk chocolade- volle|Chocolademelk volle|82|3.3|1.8|0.113|0.5|6||fris
273|Melk chocolade- magere|Chocolademelk magere|62|3.3|0.2|0.128|0.5|6.5||fris
274|Creamer koffie-|Koffiecreamer/koffiemelkpoeder Completa e.d.|560|2.1|30.8|0.833|0|9.6||
276|Vla chocolade- volle|Chocoladevla volle|88|2.4|1.6|0.125|0.8|3.7||
278|Yoghurt volle||56|3.8|1.8|0.098|0|0||
279|Melk volle||61|3.3|2.2|0.105|0|0||vocht
280|Melk koffie- volle|Koffiemelk volle|145|7.5|5|0.312|0|0||vocht
281|Melk gecondenseerde m suiker|Gecondenseerde melk met suiker|330|8.1|5.7|0.247|0|42.7||
282|Vla vanille- volle|Vanillevla volle|86|2.3|1.8|0.13|0.4|3.6||
284|Yoghurt vruchten- magere|Vruchtenyoghurt mager|67|3|0.2|0.088|0.6|6.7||
285|Melk koffie- halfvolle|Koffiemelk halfvolle Halvamel e.d.|110|7|2.7|0.323|0|0||vocht
286|Melk halfvolle||45|3.4|0.9|0.105|0|0||vocht
288|Pap havermout- bereid m volle melk ongezoet|Havermoutpap bereid m volle melk ongezoet|94|4.3|2.1|0.092|1.2|0||
289|Melk karne-|Karnemelk|30|3|0.1|0.09|0|0||vocht
290|Pap karnemelkse bloem-|Karnemelkse bloempap|52|3.7|0.3|0.103|0.1|0||
291|Topping m suiker poeder Klop-Klop||535|4.4|25.5|0.13|0|53.3||
292|Melk koffie- magere|Koffiemelk magere|57|9.9|0|0.092|0|0||vocht
293|Room koffie-|Koffieroom|210|3.3|13.2|0.158|0|0||
294|Melk magere||35|3.7|0.1|0.11|0|0||vocht
295|Melkpoeder magere||349|35.4|0.4|1.25|0|0||
296|Melkpoeder volle||478|23.9|17|0.725|0|0||
297|Melk moeder-|Moedermelk/borstvoeding|66|1.1|1.6|0.05|0|0||vocht
298|Pap rijste-|Rijstepap|86|3.1|1.7|0.19|0.1|0||
299|Room slag- onbereid|Slagroom onbereid|339|2.3|23|0.09|0|0||
300|Yoghurt Bulgaarse volle||77|4.5|2.8|0.14|0|0||
301|Yoghurt magere||37|4.1|0.1|0.107|0|0||
303|IJs room/vanille- gem|Roomijs/vanilleijs|216|2.9|8|0.122|0.5|15.6||
304|Kaas strooi- Zwitserse|Zwitserse strooikaas|228|55|0.5|8|0|0||
305|Kwark magere||51|8.4|0|0.092|0|0||
306|Kwark halfvolle||77|7.5|2.1|0.1|0|0||
307|Kwark volle||118|7.5|5.2|0.088|0|0||
308|Olie arachide-|Arachideolie|900|0|17.3|0|0|0||
310|Boter ongezouten|Roomboter ongezouten|737|0.7|53.6|0.013|0|0||
313|Olie soja-|Sojaolie|894|0.3|15.1|0|0|0||
314|Vet varkens- uitgesmolten|Reuzel uitgesmolten/Varkensvet uitgesmolten|900|0|45.8|0|0|||
315|Vet rund- uitgesmolten|Rundvet uitgesmolten/Rundervet uitgesmolten|891|0|54.5|0|0|0||
317|Olie zonnebloem-|Zonnebloemolie|897|0.3|10.6|0|0|0||
319|Cornedbeef||208|24.3|4.7|2.005|0|0.9||
320|Fazant rauw||223|31|3.7|0.25|0|||
322|Frikandel bereid m vloeibaar frituurvet|Frikandel snackbar/Frikandel gefrituurd|251|13.8|5.8|2.53|1.8|0.9||
324|Worst rook- gekookt gem|Rookworst gekookt gem|304|14.1|9.6|2.17|0.5|0.3||
326|Kroket vlees- bereid m vloeibaar frituurvet|Kroket snackbar/Kroket gefrituurd|272|8.9|5.7|1.363|1.9|2.6||
328|Ham rauwe||188|24.6|3.5|4.793|0|0.3||
330|Kalkoen rauw||141|21.8|1.7|0.165|0|0||
333|Lever runder- gekookt (vleeswaar)|Runderlever gekookt (vleeswaar)|133|20|2.2|2.265|0|0||
334|Lever varkens- gekookt (vleeswaar)|Varkenslever gekookt (vleeswaar)|132|19.8|1.5|3.312|0|4||
335|Pastei lever-|Leverpastei|318|14.2|8.5|2|0|0.1||
336|Luncheon meat blik|Smac e.d. worst blik|279|12.9|9.1|2.3|0.2|0||
337|Patrijs rauw||248|35|3.1|0.25|0|||
338|Pekelvlees||184|17.3|5|3|0|0.1||
339|Ree wild rauw||122|22.4|2.1|0.21|0|0||
340|Runderrookvlees||108|22|0.8|4.5|0|0.5||
343|Spek rook- vet rauw|Spekblokjes vet rauw|678|5|28.4|2.94|0|0||
344|Vleeswaren gem||239|16.6|6.2|2.478|0.2|||
347|Bokking gerookt|Koud gerookte haring|242|20.8|4.1|4.062|0|0||
348|Garnalen Hollandse gekookt||94|19.8|0.4|2.382|0|0||
349|Haringfilet in tomatensaus blik||201|12|3.9|1.135|0.5|||
350|Haring gezouten|Hollandse nieuwe/maatjesharing|172|17.6|2.4|2.743|0|0||
351|Krab in water blik||85|18.1|0.3|1.728|0|||
352|Kreeft gekookt||86|19.7|0.1|0.54|0|0||
353|Makreel rauw||233|18|4.3|0.212|0|0||
354|Oesters||57|6|0.8|1.25|0|0||
355|Sardines in olie blik||231|21.7|3.6|1.145|0|0||
356|Lever schelvis- blik|Schelvislever|409|7|8.1|0.625|0|||
357|Stokvis geweekt||138|32.5|0.2|0.367|0|0||
358|Eiwit kippenei rauw|Kippenei eiwit rauw|44|10.5|0|0.398|0|0||
369|Loempia gefrituurd in plantaardige olie|Maaltijdloempia bereid|181|7.1|1.5|1.52|2|1||
372|Babyvoeding maaltijd 8 mnd|Olvarit e.d. maaltijd 8 mnd|74|3.4|0.9|0.152|1.7|||
374|Suiker basterd- bruine|Basterdsuiker bruine|396|0|0|0.062|0|99||
375|Suiker basterd- witte|Basterdsuiker witte|396|0|0|0|0|99||
377|Suiker kristal-|Tafelsuiker/kristalsuiker|400|0|0|0|0|100||
378|Stroop keuken-|Keukenstroop|328|0|0|0|0|82||
381|Stroop suiker-|Suikerstroop|300|0|0|0|0|75||
382|Advocaat||236|4.3|1.1|0.138|0|23.6|13.6|alcohol
383|Sap appel-|Appelsap|46|0.1|0|0.01|0|10.5||fris
385|Vruchtendrank rode bessen|Rode bessendrank|57|0|0|0.005|0.4|||fris
386|Jenever bessen-|Bessenjenever|184|0|0|0|0|18|16|alcohol
387|Vruchtendrank zwarte bessen|Zwarte bessendrank|61|0|0|0.013|0.4|15||fris
388|Sap rode bessen-|Rode bessensap|42|0.2|0|0|0.6|10||fris
389|Bier oud bruin||38|0.5|0|0.007|0.2|3.6|2|alcohol
390|Bier pils||44|0.4|0|0.007|0.3|0|4.3|alcohol
391|Brandewijn||231|0|0|0.005|0|0|33|alcohol
392|Campari||180|0|0|0|0|10|20|alcohol
393|Jenever citroen-|Citroenjenever|180|0|0|0|0||24|alcohol
394|Cognac||224|0|0|0|0|0|32|alcohol
395|Frisdrank m suiker m cafeine|Cola m suiker m cafeine|41|0|0|0.003|0|10.4||fris
396|Sap druiven-|Druivensap|65|0.2|0|0.005|0.2|15.9||fris
399|Vruchtendrank frambozen|Frambozendrank|57|0|0|0.005|0.4|||fris
400|Frisdrank m suiker z cafeine|Ginger ale/tonic|37|0|0|0.007|0|9.2||fris
401|Jenever jonge||196|0|0|0|0|0|28|alcohol
402|Jenever oude||200|0|0|0|0|1|28|alcohol
403|Likeur 15-25 vol% alc|Tia maria e.d.|242|0|0|0|0|29|18|alcohol
405|Muskaatwijn||162|0|0|0|0|13.7|15.3|alcohol
407|Port||156|0|0|0.01|0|13|14.8|alcohol
408|Rum||234|0|0|0|0|0|33.4|alcohol
409|Sherry||111|0|0|0.068|0|3.2|14|alcohol
410|Sap sinaasappel- gepasteuriseerd|Jus d'orange/Sinaasappelsap Appelsientje e.d.|45|0.6|0|0.003|0.3|9.1||fris
413|Sap tomaten-|Tomatensap|16|0.7|0|0.9|0.4|3.2||fris
415|Vermouth zoete|Zoete Martini e.d.|150|0|0|0.07|0|16.5|12|alcohol
416|Vieux||200|0|0|0|0|1|28|alcohol
417|Limonade vruchten- m suiker|Frisdrank sinas, cassis, bitter lemon, e.d.|41|0|0|0.003|0|10.3||fris
421|Whisky||245|0|0|0|0|0|35|alcohol
422|Wijn rode||76|0.1|0|0.018|0|0.2|10.7|alcohol
423|Wijn witte droge||67|0.1|0|0.01|0|0.6|9.1|alcohol
425|Frisdrank Rivella|Frisdrank Rivella|4|0|0|0.025|0|1||vocht
427|Stroop appel- rinse|Appelstroop|280|1.8|0|0.12|4.6|58||
428|Saus barbecue-|Barbecuesaus/barbequesaus|95|0.9|0|1.637|1|13.1||
429|Bouillonblokje||273|8.1|3.3|49.218|0.5|7.1||
430|Cacaopoeder||379|18.5|12.9|0.25|34|0||
431|Chocolade melk-|Melkchocolade|548|7|21.2|0.175|2.8|40||
432|Chocolade puur|Bittere chocolade/Pure chocolade|531|6.5|20.5|0.025|7.2|41||
433|Vlokken chocolade- melk|Chocoladevlokken melk|454|5.8|9.3|0.122|3.5|61||
434|Boter chocolade-|Chocoladeboter|515|1.6|9.6|0.5|2.4|32.4||
435|Vlokken chocolade- puur|Chocoladevlokken puur|444|5.2|9.4|0.062|7|63.3||
436|Pasta chocolade- hazelnoot|Hazelnootpasta|562|5.7|9.2|0.133|2.9|46.2||
437|Saus cocktail/party/tafel- 25% olie|Cocktailsaus 25% olie|293|0.7|4|1.242|0.2|11||
439|Gelatine||352|88|0|0.125|0|||
440|Gember op siroop blik/glas|Stemgember|288|1.8|0|0.125|2.5|67||
441|Gistextract Marmite||238|38.4|0|9.8|3.1|0.5||
442|Hagelslag vruchten-|Gekleurde muisjes/Vruchtenhagelslag|393|0.1|0|0|0|98.2||
443|Honing||321|0.3|0|0.025|0|80||
444|Pasta chocolade- puur|Chocoladepasta puur|575|3|10|0.2|4.1|50||
445|Jam|Huishoudjam|248|0.3|0|0.025|1.2|45.8||
446|Kauwgom|Kauwgum|280|0|0|0.003|0|70||
447|Kauwgom z suiker|Suikervrije kauwgum|171|0.1|0.5|0.035|2.4|0||
449|Kokosbrood||426|3.2|14.2|0.1|5.6|33.8||
450|Zuurtjes|Hoestbonbon/rang e.d. snoepjes|380|0|0|0.062|0|71||
451|Mayonaise||664|1.1|8.5|0.753|0.2|3.4||
453|Pepermunt|Tic-tac mint, after dinner mints|395|0.6|0|0.022|0|98.2||
454|Piccalilly||53|1.3|0.1|1.2|1.8|4.4||
455|Pindakaas||654|22.5|8.9|0.62|8|0||
457|Jam rozenbottel- m vit C|Rozenbotteljam|260|1.8|0.1|0.062|1|56.6||
458|Saus sla- 25% olie|Dressing slasaus 25% olie|278|0.4|2.6|1.43|0.2|6.5||
461|Toffee|Fruittoffee|401|0.6|5.3|0.035|0.1|65.2||
462|Ketchup tomaten-|Tomatenketchup|77|1|0|1.52|0.8|9.8||
463|Siroop vruchtenlimonade-|Limonadesiroop/ranja|233|0|0|0.003|0|57.3||fris
464|Broodbeleg zoet gem||422|3|5.5|0.095|2.5|54.9||
465|Saus frites- 25% olie|Fritessaus 25% olie|296|0.5|3.9|1.397|0.2|6.8||
466|Saus frites- 35% olie|Fritessaus 35% olie|375|0.7|3.5|1.375|0|7.6||
467|Pannenkoek huishoudelijk bereid m margarine||206|8.3|2.5|0.542|1.6|0||
468|Tompouce||315|3.8|7.4|0.503|0.9|18.2||
469|Babi pangang z rijst||131|10.2|1.9|0.75|0.4|||
470|Bami goreng z ei||168|6.6|0.9|0.41|1.4|||
471|Nasi goreng m ei||144|4.4|0.9|0.912|0.9|||
472|Tjap tjoi z rijst||61|3.9|0.7|0.61|0.9|||
473|Foe yong hai z rijst||96|4.8|1.5|0.86|1.3|||
474|Oliebol gevuld m krenten en rozijnen||259|5.9|1.3|0.763|2.5|0||
475|Lever kippen- rauw|Kippenlever rauw|128|19.1|1.7|0.265|0|||
479|Melk karne- m vruchten|Karnemelk m vruchten|51|3.3|0.3|0.113|0|4.6||fris
480|Biscuit fourre omhuld m chocolade|Sandwichbiscuit omhuld m chocola/chocoprince e.d.|500|5.4|11.6|0.45|1.9|40.1||
481|Koek Bastogne|Kandijkoek|493|4.9|9.3|0.802|1.9|39.7||
482|Spekkie||334|4.1|0.1|0.01|0.3|68.2||
484|Spread fruit- minder suiker|Jam 50% minder suiker/halviture/halvajam/fruitspread|118|0.5|0|0.04|1.7|22||
485|IJs room/vanille- cornet m chocola en nootjes|Ijs Cornetto e.d.|302|3.9|10.5|0.105|0.9|19.4||
486|Vlaai vruchten-|Vruchtenvlaai|228|2.9|2.5|0.57|1.1|7.5||
487|Candybar Mars||449|4.1|7.8|0.42|1.3|58.1||
488|Puddingpoeder instant chocolade|Kloppudding e.d. poeder chocolade-|363|3.4|1.3|2.8|4.8|61||
489|Vlaai rijste-|Rijstevlaai|211|4.5|3|0.655|0.7|4.7||
497|Siroop vruchtenlimonade- vruchtenmix m rozenbottel|Limonadesiroop vruchtenmix/Roosvicee Original|185|0.3|0|0.013|0.6|44.8||fris
498|Siroop vruchtenlimonade- Roosvicee Fruitkracht Ferro|Limonadesiroop Roosvicee Fruitkracht Ferro|222|0.2|0|0.02|0.3|54.4||fris
500|Siroop vruchtenlimonade- Roosvicee Fruitkracht Pruimen|Limonadesiroop Roosvicee Fruitkracht Pruimen|225|0.2|0|0.01|0.2|55.2||fris
511|Kaas Edammer 40+||324|25.5|15.8|2.58|0|0||
513|Kaas Goudse 48+ gem|Kaas 48+ Beemster e.d.|370|22.9|19.9|1.675|0|0||
514|Kaas 20+ Leidse/Friese nagel-|Nagelkaas friese/leidse 20+|240|33.1|7.8|1.968|0|0||
515|Kaas smeer- volvet 48+|Smeerkaas volvet 48+|260|13.4|12.2|2.328|0.5|0||
516|Kaas smeer- 40+|Smeerkaas 40+|227|16|9.5|1.625|0|0||
517|Kaas smeer- 20+|Slankie e.d. 20+ smeerkaas|137|17.2|3.8|2|0|0||
520|Drop zoute||330|12.2|0.2|0.307|3.1|44.2||
521|Drop dubbelzoute||330|12.2|0.2|0.375|3.1|44.2||
522|Drop zoete||333|7.3|0.4|0.315|1|51.5||
523|Stophoest||396|0.6|0|0.022|0|91.4||
524|Chocolade in krokant suikerlaagje M&M's|M&m's zonder pinda's/smarties e.d.|487|4.6|12.9|0.217|2.7|66.4||
525|Candybar Milky Way||448|4|7.7|0.568|0.6|61.5||
526|Candybar Bounty||486|3.7|19.8|0.26|1.5|44.4||
528|Candybar Snickers||484|8.7|7.3|0.555|1.3|48||
530|Bakmix voor pannenkoeken|Pannenkoekenmix|332|9.5|0.1|0.825|5.1|0||
531|Bakmix voor poffertjes|Poffertjesmix|329|9.3|0.4|1.2|5.1|0||
532|Pudding chocolade-|Chocoladepudding|112|3.4|1.3|0.098|1.4|9.7||
535|Cacaopoeder gezoet||376|4.5|1.6|0.217|6|78.1||
538|Rabarbermoes m suiker|Rabarbercompote met suiker|82|0.5|0|0|2|18.4||groente
539|Dessertsaus vruchten-|Aardbeiensaus|189|0.3|0|0.01|0.7|31.9||
540|Dessertsaus chocolade-|Chocoladesaus|269|2.1|1.1|0.022|0.5|48.3||
541|Pindakaas m stukjes pinda||651|20|8.6|0.6|7.9|4.8||
546|Noten borrel-|Borrelnoten/tijgernoten/knabbelnoten|532|13.2|4.5|1.637|4.8|3.2||
548|Saus schaschlik-|Schaschliksaus/Shaslicksaus/Sjasliksaus|109|0.8|0|2.1|0.9|17.3||
555|Topping m suiker opgeklopt Klop-Klop||111|3.5|4.2|0.11|0|||
556|Kaas Camembert 45+||306|25|14.9|1.975|0|0||
557|Selderij bleek- rauw|Bleekselderij rauw|14|1|0|0.15|1.1|0||groente
558|Selderij knol- rauw|Knolselderij rauw|38|2|0|0.2|4.9|0||groente
559|Koolraap rauw||30|0.7|0|0.037|3|||groente
560|Koolrabi rauw||31|0.9|0|0.037|2.8|0||groente
561|Postelein rauw||13|1|0|0.075|2.5|0||groente
562|Prei rauw||28|1.5|0|0.01|3|0||groente
563|Snijbiet rauw||29|3|0|0.5|2.5|0||groente
564|Spruitjes rauw||46|2.3|0.1|0.018|4.1|||groente
566|Worst knak- blik/glas|Knakworst/Frankfurter/Cocktailworstje|201|12|5.4|1.95|0.1|0.3||
567|Worst boterham-|Boterhamworst|306|11.6|9.7|2.165|0.2|0.7||
568|Worst bloed-|Bloedworst|386|12.4|11.4|1.983|2.5|0.5||
570|Candybar Nuts||497|4.6|7.9|0.05|3.3|51.6||
575|Spread sandwich- naturel|Sandwichspread naturel|235|1.6|1.3|1.33|0.8|14||
577|Salade huzaren-|Huzarensalade|149|2.1|0.8|1.08|2.1|||
583|Ketchup hot chilli||101|1.2|0.1|3.1|0.8|18.3||
584|Ketchup curry-|Curryketchup|129|0.8|0.1|1.617|1.5|21||
590|Zemelen tarwe-|Tarwezemelen|274|15.4|0.8|0.007|45.4|0||
591|Ontbijtproduct All-Bran Plus Kellogg's|Ontbijtgranen All-bran plus Kellogg's|334|14|0.7|0.9|27|18||
593|Kaas Brie 50+||318|23|16.3|2.07|0|0||
595|Cacaoproduct poeder Ovomaltine||370|11.2|1|0.75|4.9|51.7||
596|Knackebrod goudbruin|Cracker knackebrod goudbruin|410|12.3|1.1|1.08|5.8|3.4||
598|Water 0-50 mg calcium p liter|Kraanwater zacht|0|0|0|0.005|0|0||vocht
599|Water 50-100 mg calcium p liter|Kraanwater 50-100 mg calcium p liter|0|0|0|0.005|0|0||vocht
600|Water >100 mg calcium p liter|Kraanwater hard|0|0|0|0.005|0|||vocht
601|Olie olijf-|Olijfolie|900|0|14.9|0|0|0||
602|Zalm blik||146|20.4|1.6|0.993|0|0||
603|Paling gerookt||351|19.1|8|1.458|0|0||
604|Makreel gestoomd||315|19.5|5.6|0.625|0|||
605|Krentjebrij Bessola|Watergruwel Bessola|75|0.6|0|0.007|1|8||
606|Olie Becel Blend Classic|Becel olie|900|0|9.1|0|0|0||
607|Olie saffloer-|Saffloerolie|900|0|10.2|0|0|0||
608|Olie mais/maiskiem-|Maiskiemolie/maisolie|900|0|13.8|0|0|0||
609|Nasischijf diepvries gefrituurd in plantaardige olie|Nasibal bereid|298|5.8|3.2|1.94|0.7|||
610|Bamibal gefrituurd in plantaardige olie|Bamischijf bereid|275|7|2.7|1.94|0.7|||
616|Saus sate- kant-en-klaar bereid|Satesaus bereid/Pindasaus bereid|247|7.5|1.9|1.377|2.4|9.9||
618|Zoutje luchtig aardappelbasis Nibb-it|Cheetos Nibb-it sticks|482|3.3|2.4|2.35|3.3|0.9||
619|Zoutje aardappel- Wokkels||493|3.4|2.3|2.7|2.8|0.9||
620|Fritessticks gem||522|6.5|4.8|1.535|3.3|1||
621|Pinda's omhuld m chocolade in krokant suikerlaagje M&M's|M&m's met pinda's|511|9.8|8.5|0.09|3.9|44||
622|Puddingpoeder instant overige smaken|Kloppudding e.d. poeder overige smaken|387|0.2|0.4|2.8|0|74||
630|Popcorn naturel gepoft z olie||386|13|0.5|0.007|5|0||
633|Bokkenpootje||454|5.5|9.2|0.135|1.5|41.9||
634|Koek kokos-|Kokoskoek/Klapperkoek|517|6|20|0.575|2|27.4||
635|Koekje krakeling||497|6.7|16.2|0.807|1.3|26.6||
636|Koek muesli-|Mueslikoek|394|6.5|7.4|0.25|3.3|2.2||
638|Worst cervelaat-|Plockworst/snijworst|375|17.8|12.5|3.402|0.7|0.6||
639|Spek ontbijt-|Ontbijtspek|312|15.7|9.8|3.368|0|0.5||
640|Worst lever-|Leverworst|294|14.5|8.5|1.802|0.5|0.1||
641|Bacon||188|18.5|4.7|3.81|0|0.3||
642|Pate room-|Roompate|360|9.6|11.4|2|1.1|1.7||
643|Casselerrib gerookt/gekookt||130|18.3|1.9|1.808|0|2.8||
644|Koffie bereid||1|0.2|0|0.003|0|0||vocht
645|Thee bereid||0|0|0|0.005|0|0||vocht
650|Kool rode m appeltjes diepvries gekookt||57|1.1|0.2|0.5|2.2|5.8||groente
651|Spinazie a la creme diepvries gekookt||44|2.9|1.5|0.53|1.3|0||groente
653|Ontbijtproduct Rice Krispies Kellogg's|Ontbijtgranen rice krispies Kellogg's|389|7|0.6|1|2.9|7.9||
654|Kaas huttenkase|Cottage cheese|92|11.2|2.5|0.925|0|0||
655|Beschuit volkoren/meergranen||394|14|1|0.6|8.5|10.9||
657|Yoghurtdrank|Drinkyoghurt|57|1.6|0.1|0.098|0.5|7.9||
658|Rijst witte gekookt||146|3.2|0.1|0.01|0.7|0||
659|Pasta witte gem gekookt|Macaroni/spaghetti/tagliatelle/noedels/mie/vermicelli witte gem gekookt|142|5.1|0.1|0.01|1.4|0||
660|Bonen bruine blik/glas|Bruine bonen blik/glas|120|6.5|0.1|0.297|7.9|0||peul
664|Sap grapefruit-|Grapefruitsap|34|0.5|0|0.007|0.4|7.3||fris
665|Banaan bak- rijp rauw|Bakbanaan/bakbanen plantain rijp rauw|138|1.3|0|0.01|2.3|0||fruit
667|Cassave rauw|Maniokwortel rauw|142|0.6|0.1|0.013|1.7|||
668|Taro rauw|Chinese tajer rauw/Chinese tayer rauw|119|1.4|0.1|0.01|3.5|||
669|Yam rauw||124|1.5|0.1|0.005|1.3|||
670|Pomtajer rauw|Tajerknol rauw/Pomtayer rauw|136|2|0|0.043|2|||
671|Aardappel zoete rauw|Bataat zoete rauw|91|1.2|0.1|0.1|2.4|||
672|Agoemawiwiri rauw||60|5|0||1.4|||groente
673|Amsoi rauw|Mosterblad rauw|32|2.5|0|0.062|3.2|||groente
674|Antroewa rauw|Afrikaanse aubergine|30|1|0|0.007|1.2|||groente
675|Dagoeblad rauw|Waterspinazie/kangkoeng rauw|34|3|0|0.113|1.1|||groente
676|Kaisoi rauw||32|3|0|0.06|0.1|||groente
677|Klaroen rauw||56|4|0|0.01|1.5|||groente
679|Kousenband rauw|Bonen kousenband rauw|43|3|0|0.015|1.3|||groente
680|Okra rauw|Oker rauw|23|1.9|0|0.018|3.2|||groente
681|Poeng rauw||31|1|0|0.007|1.5|||groente
682|Pompoen rauw||14|0.7|0.1|0.005|1|0||groente
683|Sopropo rauw|Bitterkomkommer rauw|15|1|0.1|0.013|2.8|||groente
684|Tajerblad rauw|Tayerblad/boterblad|19|2|0|0.022|1.4|||groente
685|Bonen black eyed gedroogd||367|23|0.3|0.055|4.4|||
686|Erwten split- gele/groene gedroogd|Splitpesie erwten gedroogd|359|22|0.8|0.04|4.7|0||
689|Avocado||186|2|2.1|0.013|3.1|0||groente
690|Guave (met roze vruchtvlees)||75|2.6|0.3|0.005|5.3|0||fruit
691|Limoen|Lemmetje|41|0.7|0|0.005|2.8|0||fruit
692|Mango||66|0.6|0|0.003|1.6|0||fruit
693|Papaja||39|0.5|0.1|0.003|1.7|0||fruit
694|Tamarinde||301|3|0|0.007|0.3|||
695|Meel cassave-|Cassavemeel|354|0.9|0.2|0.033|7.7|0||
696|Meel mais-|Maismeel|363|6.1|0.2|0.003|8.3|0||
697|Bojo cassavetaart Surinaams||214|1.9|5.8|0.06|2.3|11.2||
698|Rundvlees gezouten rauw Surinaams|Surinaams zoutvlees rauw|201|14.5|6.3|12|0.2|||
699|Rundvlees gezouten gedroogd Surinaams|Surinaams zoutvlees gedroogd|305|65|1.9|12|0|||
702|Garnalen gezouten gedroogd||274|63|0.5|10.825|0|||
703|Bakkeljauw (gedroogde gezouten kabeljauw)|Kabeljauw/klipvis gedroogd gezouten|355|82|0.6|17.567|0|||
704|Garnalenpasta trassie||208|37|1.3|35.9|2.7|0||
712|Rijst zilvervlies- rauw|Zilvervliesrijst onbereid|357|8.3|0.6|0.003|3|0||
713|Wafel stroop- gem|Stroopwafel gemiddeld|473|3.8|10.1|0.64|1.6|36.7||
714|Kaas blauwschimmel Roquefort||357|19|20.2|4|0|0||
716|Kaas Saint Paulin/Port Salut||341|21.5|18.4|1.667|0|0||
717|Chocolade melk- m hazelnoten|Melkchocolade m hazelnoten |562|7.7|16.9|0.1|3.7|37.3||
718|Kaas Parmezaanse||404|40|17.6|2.5|0|0||
719|Kaas room- zachte Mon Chou|Roomkaas verse Mon Chou|316|6.8|20.2|0.6|0|0||
721|Kaas Limburgse||283|21|13.7|2.5|0|||
722|Kaas Gruyere||433|29|22.5|1.25|0|0||
724|Kaas Emmentaler||387|29|19.5|1.125|0|0||
725|Kaas Cheddar||415|25.5|22.4|1.675|0|0||
726|Kaas blauwschimmel Bluefort|Blauwschimmelkaas Bluefort|405|17.9|24.1|2.5|0|0||
727|Bonbon m likeur||383|3.3|10|0.013|3.6|46.8|2.3|
728|Kaas room- zachte Boursin|Roomkaas zachte boursin/kaas verse boursin|411|7.5|23.5|1.325|0|0||
729|Halvanaise||400|1|6.1|1.875|0.2|5||
736|Pudding vanille-|Vanillepudding|89|3.9|1|0.122|0|5.8||
737|Aardappelpuree instant- gem bereid||83|2.9|0.9|0.175|1.1|||
747|Mineraalwater m en z koolzuur gem|Mineraalwater naturel (zonder/met koolzuur)|0|0|0|0.003|0|0||vocht
749|Vlaaivulling blik||99|0.5|0|0.025|1.3|14||fruit
750|Marshmallows||329|4.6|0|0.005|0.2|63.1||
751|Drop Engelse||394|3.7|4|0.143|2|65||
752|Winegum/fruitgom|Fruitgum|319|5|0.2|0.065|0.2|49.2||
757|Soep heldere m soepgroente en vermicelli||17|0.7|0.1|0.738|0.6|||
758|Soep heldere m vlees (rund/kip)||39|4.9|0.6|0.787|0|||
759|Soep heldere m soepgroente||10|0.4|0.1|0.753|0.6|||
760|Soep heldere m vlees (rund/kip) en vermicelli||46|5.1|0.6|0.77|0.1|||
761|Soep heldere m vlees (rund/kip) en soepgroente||36|4.1|0.5|0.625|0.5|||
762|Soep heldere m vlees (rund/kip), soepgroente en vermicelli||42|4.4|0.5|0.635|0.5|||
763|Soep gebonden m soepgroente||36|0.7|0.9|0.745|0.7|||
764|Soep gebonden m vlees (rund/kip)||64|4.9|1.4|0.777|0.1|||
765|Soep maaltijd- m peulvruchten z vlees|Erwtensoep/bonensoep z vlees en m groente|58|3.3|0.3|0.682|3.8|||
766|Soep maaltijd- m peulvruchten en vlees|Erwtensoep/bonensoep m vlees en m groente|99|6.3|1.2|0.698|3.4|||
767|Mousse chocolade- huishoudelijk bereid|Chocolademousse huishoudelijk bereid|301|8.9|8.8|0.208|2.6|25.4||
782|Worst thee-|Theeworst|329|12|11.7|2.5|0|0.5||
783|Worst paling-|Palingworst|308|13|9.6|2.325|0.1|1.5||
784|Ham achter-|Achterham|134|18|1.9|2.147|0.1|0.4||
785|Ham schouder-|Schouderham|133|16.4|2.1|2.065|0.4|0.6||
787|Ragout m vlees||101|8.4|0.8|0.56|0.2|0||
788|Goulash||112|10.5|1.6|0.715|0.7|||
789|Koek boter-|Boterkoek|456|4.6|16.9|0.393|1.5|25.2||
790|Amandelspijs m ei||446|10.3|1.9|0.045|2.9|41.8||
791|Soep heldere m vermicelli||15|0.5|0.1|0.943|0.1|||
792|Soep gebonden m vlees (rund/kip) en soepgroente||55|2.9|1.2|0.625|0.6|||
796|Worst incl leverproducten gem||343|15.7|10.5|2.698|0.3|||
797|Soep op groentebasis bereid pakje|Groentesoep pakje bereid|23|0.5|0.5|0.723|0.1|||
798|Soep op vleesbasis bereid pakje|Kippensoep/rundvleessoep pakje bereid|13|0.7|0.1|0.76|0.4|||
799|Soep op peulvruchtenbasis bereid pakje|Erwtensoep/bonensoep pakje bereid|45|2.7|0.3|0.66|2.5|||
800|Soep op groentebasis kant-en-klaar blik/zak/pak|Groentesoep blik/zak/pak kant-en-klaar|47|1.3|1.2|0.703|0.8|||
801|Soep op vleesbasis kant-en-klaar blik/zak/pak|Kippensoep blik/zak/pak kant-en-klaar|25|2|0.5|0.73|0.2|||
802|Soep op peulvruchtenbasis kant-en-klaar blik/zak/pak|Erwtensoep/bonensoep blik/zak/pak kant-en-klaar|80|4|1.5|0.733|3|||
804|Kaas schapen- vers|Schapenkaas vers|238|17|12.2|3.25|0|0||
805|Kruidenbitter Jagermeister||294|0|0|0|0|14|34|alcohol
807|Spread fruit- m zoetstof|Jam m zoetstof/Suikervrije jam/Fruitspread z suiker|156|0.4|0|0.013|1.2|0||
809|Santen kokoscreme vast|Santen klappercreme vast|686|6.8|51.3|0.04|0.5|0||
810|Filet americain||240|14.2|4|1.782|0.9|1.3||
811|Pasta volkoren rauw|Macaroni/spaghetti volkoren onbereid|344|13.3|0.3|0.022|7.5|0||
812|Room zure||134|3|7.8|0.1|0|0||
813|Schol rauw||76|16.4|0.3|0.367|0|0||
814|Vissticks gebakken in zonnebloemolie||239|16.4|2|0.95|0.4|||
815|Vissticks onbereid||194|13|1.4|0.77|0.8|0.5||
817|Schol gebakken||194|22|3.3|0.275|0|||
818|Lekkerbekje gefrituurd in plantaardige olie||210|19|2.2|1|0.2|0.3||
819|Kabeljauw gekookt||105|23|0.2|0.27|0|0||
820|Kabeljauw rauw||75|17.5|0.1|0.228|0|0||
822|Bokking bak- gebakken|Panharing gebakken|299|21.6|5|1.208|0.1|||
823|Peper zwarte/witte||332|11|0.7|0.11|26.4|||
824|Mosterd||129|6.7|0.4|3.56|3|2.7||
825|Nootmuskaat||536|6|30|0.04|4|||
826|Kaneel||316|4|1.4|0.065|24.4|||
827|Komijnzaad gedroogd||427|18|1.9|0.42|10.5|||
828|Kruidnagel||431|6|1.9|0.608|9.6|||
829|Bieslook vers||62|4|0.3|0.007|2.3|||
830|Knoflook rauw||158|6.4|0.1|0.043|2.1|0||groente
831|Kervel vers||44|4|0.2|0.025|2.4|||
832|Gemberwortel||81|1.8|0.2|0.033|2|0||
833|Appelcarre||278|3.7|5|0.413|1.7|||
835|Taart kwark-|Kwarktaart/kwarkgebak|218|5.5|7.3|0.233|0.5|11.2||
836|Koekje zand-|Zandkoekje|479|4.6|11.5|0.835|1.9|22.3||
838|Sesamzaad z schil||632|22.7|8.4|0.065|8.9|0||
839|Bonen soja- gedroogd|Sojabonen gedroogd|418|35.9|2.8|0.013|22|||
841|Zout m toegevoegd jodium|Jozo zout|0|0|0|97.5|0|0||
842|Bouillonpoeder||197|20.2|1|55.708|0|10.2||
843|Broodje worsten- diepvries bereid in oven|Worstenbroodje diepvries bereid in oven|369|11|7.6|1.005|0.9|||
844|Dressing naturel z olie||32|0|0|1.9|0|7.4||
845|Candybar Twix||495|4.5|13.8|0.408|1.5|45||
847|Gierst rauw|Gierst onbereid|368|11.8|0.9|0|2.6|0||
848|Grapefruit op siroop blik/glas||66|0.5|0|0.025|0.9|||
849|Venkel rauw||17|1|0|0.028|2.4|0||groente
850|Groente zoetzuur atjar tjampoer glas||42|1|0|1.015|2.4|3||
851|Paprika zoetzuur glas||16|0.9|0|1.5|1.7|0.5||
852|Salade selderij- lunch/borrel|Selderij-/selleriesalade lunch/borrel|206|1|2.8|0.883|3.2|6.5||
853|Gado gado z rijst en z ei||103|3.7|1.1|0.372|2.3|||
854|Taart vruchten- v biscuitdeeg m slagroom|Vruchtentaart/gebak v biscuitdeeg m slagroom|228|3.1|8|0.133|0.8|13||
855|Speculaas gevulde||437|7.2|6.9|0.705|2.2|27.4||
856|Rosti onbereid||123|2.5|0.3|0.1|2.2|||
857|Madeira||166|0|0|0.01|0||18|alcohol
858|Juspoeder||342|10.8|1.6|18.39|2.4|||
859|Aroma vloeibaar|Maggi e.d. vloeibaar aroma|70|10.6|0.1|19.5|0.5|4.8||
860|Aroma strooi-|Aromat e.d. strooiaroma|176|9.9|0.7|59|0.6|||
861|Sap bieten-|Bietensap|34|0.9|0|0.045|0|7.4||fris
862|Milkshake m vers fruit||97|2.4|1.3|0.072|0.4|10.8||
863|Yoghurt vruchten- volle|Vruchtenyoghurt vol|97|3.7|2.1|0.115|0.6|8.4||
865|Sate kip- m saus bereid|Kipsate m saus bereid|175|13.1|2.5|1.41|1.2|||
866|Fruitgom pectine gesuikerd|Vruchtenkoekje/snoep op pectinebasis vruchtensmaak|341|0.3|0|0.155|0.7|62.8||
867|Lijnzaad||477|19|2.9|0.07|34.8|0||
869|Meel soja-|Sojameel volvet|429|39.1|3.4|0|17.9|0||
870|Drink soja- z suiker|Sojadrink naturel|35|3.4|0.3|0.028|0.6|0||vocht
871|Sojapasta miso||130|11.7|0.7|12.845|6.6|||
872|Zonnebloempitten||647|18|6|0.155|7.4|0||
873|Biscuit meergranen- Liga Evergreen krenten||390|6.9|0.6|0.35|6.3|9||
875|Appel m schil gem||56|0.3|0|0.003|2|0||fruit
876|Pinda's gezouten|Aardnoten gezouten/zoute pinda's|620|24.8|7.4|0.875|6.8|0||
878|Croissants uit blik afgebakken||421|7|13.2|1.225|2.6|2.9||
879|Boter gezouten|Roomboter gezouten|737|0.7|53.6|1|0|0||
880|Smeltjus onbereid pakje||650|1|38.4|3.415|0|0||
882|Kaas Kernhemmer 60+||443|18.6|26.6|1.5|0|0||
883|Kaas Old Amsterdam 48+||404|26|21.5|2.2|0|0||
884|Paprika rode rauw|Paprika rood rauw|25|0.8|0|0.003|1.8|0||groente
885|Paprika rode gekookt|Paprika rood gekookt|28|0.9|0|0.005|1.7|0||groente
893|Sate varkens- m saus bereid|Varkenssate m saus bereid|158|11.9|1.4|1.427|1.2|||
898|Pasteibakje roomboter-|Pasteitje roomboter- bakje ongevuld|570|8.9|26.1|1|2.4|0||
899|Pasteibakje z roomboter|Pasteitje z roomboter bakje ongevuld|566|8.4|7.5|1.1|2.5|0||
901|Broodje worsten-|Worstenbroodje|382|11.8|8.7|1.637|0.9|0||
908|Soepballetjes blik|Gehaktballetjes soep- blik|189|10|5.6|1.625|0.2|0.1||
912|Pudding frambozen- m rode bessensaus|Frambozenpudding met bessensaus|104|3.4|1.4|0.17|0|10.8||
917|Kwark vruchten- halfvolle|Vruchtenkwark halfvol/Kwark vanille- halfvol|109|5.9|2.3|0.075|0.8|6.7||
918|Schol gekookt||98|19|0.5|0.275|0|0||
919|Koolvis (Atlantisch) gekookt||114|25|0.3|0.238|0|||
920|Broccoli gekookt||27|3.9|0.1|0.013|2.7|0||groente
921|Broccoli rauw||27|2.9|0.1|0.013|3.1|0||groente
922|Courgette rauw||18|1.3|0.1|0.003|0.9|0||groente
923|Sap peren-|Perensap|39|0.1|0|0.007|0.1|9.5||fris
925|Koek ontbijt- volkoren|Ontbijtkoek volkoren|308|3.1|0.4|0.5|4.5|34.4||
927|Kaas 20+ natriumarm||264|36.7|8.4|0.125|0|||
928|Kaas 40+ natriumarm||339|29.4|16|0.125|0|||
929|Chocolade melk- suikervrij|Suikervrije melkchocolade|485|7.1|21.6|0.198|6.7|0||
930|Wijn pleegzusterbloed-|Pleegzuster Bloedwijn|154|0|0|0.018|0||14|alcohol
931|Kwark vruchten- magere|Vruchtenkwark mager|80|8.6|0.1|0.077|0.3|5.2||
938|Pudding griesmeel- m rode bessensaus|Griesmeelpudding met rode bessensaus|113|2.8|1.4|0.23|0.1|11.7||
940|Pudding vanille- m aardbeiensaus|Vanillepudding met aardbeiensaus|112|4.1|1.5|0.17|0|12.5||
943|Bitterbal bereid in oven||302|11|6.2|1.815|1.9|3||
944|Kroket vlees- bereid in oven||204|8.9|3.1|1.363|1.9|2.6||
948|Rosti bereid z vet||149|1.9|0.5|0.1|2.2|2.3||
950|Gist vers||66|11.4|0.1|0.04|6.2|||
951|Bonen sperzie- gekookt|Sperziebonen/haricots verts gekookt|25|1.8|0.1|0.005|2.9|0||groente
952|Kool boeren- diepvries gekookt|Boerenkool diepvries gekookt|37|2|0.3|0.025|2.5|0||groente
953|Doperwten diepvries gekookt||92|6|0|0.015|4.5|0||groente
954|Bonen sperzie- diepvries gekookt|Sperziebonen diepvries gekookt|34|1.8|0|0.013|2.1|0||groente
957|Asperge witte gekookt||21|1|0.1|0.013|1.2|0||groente
958|Biet rode gekookt|Rode bieten gekookt/Kroten gekookt|30|1.2|0|0.155|2.9|0||groente
959|Kool boeren- rauw|Boerenkool rauw|33|3|0.1|0.07|4.7|0||groente
960|Schorseneren gekookt||84|1|0.2|0.013|1.7|0||groente
961|Bonen snij- gekookt|Snijbonen gekookt|23|1.8|0|0.005|4.2|0||groente
962|Bonen tuin- gekookt|Tuinbonen gekookt|45|5|0|0.013|4.7|0||groente
963|Doperwten gekookt||69|4|0|0.025|4.5|0||groente
964|Peultjes gekookt||33|2|0|0.013|2.5|0||groente
966|Courgette gekookt||19|1.5|0|0.003|1.1|0||groente
967|Venkel gekookt||17|1|0|0.175|2.4|0||groente
969|Kapucijners gekookt||127|9.5|0.1|0.007|8.9|0||peul
970|Linzen groene en bruine gekookt||99|8.8|0.1|0.022|5.3|0||peul
971|Bonen soja- gekookt|Sojabonen gekookt|123|10.6|0.8|0.007|6.5|0||peul
972|Erwten groene gekookt||126|8.4|0.3|0.013|8.2|0||peul
975|Knackebrod sesam|Cracker knackebrod sesam|421|12.8|1.7|1.042|5.1|1.7||
976|Knackebrod lichtgewicht|Cracker knackebrod lichtgewicht|334|10|0.2|1|22|0.2||
980|Sportvoeding reep Isostar Energy Bar|Sportvoeding energiereep isostar high/long energy|399|5|1.8|0.613|3|35.4||
982|Aardappelen z schil gekookt gem||83|1.9|0.1|0.01|1.6|0||
995|Soep op groentebasis natriumarm bereid|Groentesoep natriumarm|22|0.8|0.1|0.025|0.7|||
1007|Granaatappel||91|1|0.2|0.003|3.4|0||fruit
1008|Toetje m room||105|2.5|2.4|0.145|0.2|8||
1010|Vijgen vers||84|1|0|0.003|2|0||fruit
1011|Roggebrood volkoren natriumarm|Fries/donker roggebrood natriumarm|201|5.6|0.2|0.01|8.3|||
1013|Paneermeel||357|11.6|0.3|0.85|8.1|0||
1014|Rijst zilvervlies- gekookt|Zilvervliesrijst gekookt|131|3.1|0.2|0.013|2.1|0||
1015|Tarwe gebroken bulgur rauw|Bulgur onbereid|340|12.3|0.2|0.043|12.5|0||
1017|Tarweroggebrood volkoren|Volkorenbrood tarwerogge|234|9.7|0.4|0.917|7.2|0||
1018|Vlokken rogge-|Roggevlokken|318|8.1|0.2|0.003|21.2|0||
1019|Grutten boekweit-|Boekweitgrutten|353|7.5|0.3|0.003|2.3|0||
1020|Meel bak- zelfrijzend|Zelfrijzend bakmeel|334|9.8|0.3|1.525|4.1|0||
1021|Artisjok rauw||49|2|0|0.118|1.5|||groente
1022|Beschuit natriumarm||399|14|1.2|0.092|2.3|||
1023|Bloem rijste- verrijkt m vit B1|Rijstebloem verrijkt|380|7.5|0.2|0.015|0.5|0||
1025|Gist gedroogd||390|48|0.8|0.125|0|||
1056|Kiwi groene||62|0.9|0.2|0.007|2.3|0||fruit
1057|Kaki / Sharonvrucht|Persimon|77|0.5|0|0.003|0.5|0||fruit
1065|Glucosepoeder|Druivensuiker/Dextrose|364|0|0|0|0|91||
1074|Passievrucht|Maracuja|52|2.6|0.1|0.048|3.3|0||fruit
1076|Kefir||40|3.5|1|0.118|0|0||
1087|Sla mol- rauw|Molsla/ paardenbloemblad rauw|55|3|0.2|0.19|1.2|0||groente
1090|Lychee||72|0.9|0|0.003|1|0||fruit
1094|Pate/smeerworst vegetarisch obv voedingsgist|Pate Tartex e.d.|218|4.6|8.6|1.45|2.8|||
1095|Erwten kikker- gekookt|Kikkererwten gekookt|138|7.6|0.4|0.007|8.8|0||peul
1096|Zalm gerookt||188|21.8|2.5|2.5|0|0||
1097|Kaviaar|Kuit van de steur|281|24|5.1|5.3|0|||
1098|Inktvis rauw||73|16|0.2|0.275|0|||
1099|Kumquat||52|0.9|0.1|0.015|3.8|||fruit
1100|Haring in (zoet)zuur|Zure haring|208|16|4.3|2.045|0|0||
1101|Slakken wijngaard-|Escargots|85|16|0.4|0.175|0|||
1104|Kaas rook- 45+|Rookkaas|331|21.2|17.1|2.61|0.1|0||
1105|Meloen water-|Watermeloen|36|0.5|0|0.005|0.6|0||fruit
1106|Meloen suiker-|Suikermeloen/honingmeloen|30|0.9|0|0.05|0.6|0||fruit
1108|Kaas Rambol||291|13.6|11.8|2.165|0.7|||
1109|Kaas smeer- 60+ Kiri|Smeerkaas Kiri 60+|330|8.5|18|1.525|0|0||
1110|Kaas Stilton||388|21.3|21.8|2.125|0|||
1111|Kaas Camembert 30+||223|24|9.1|2.25|0|||
1112|Kaas rauwmelkse 48+|Boerenkaas 48+/Rauwmelkse kaas 48+|392|26|20.8|2.2|0|0||
1113|Kaas 48+ natriumarm||381|26.1|20|0.125|0|||
1116|Meloen op siroop blik/glas||80|0.5|0|0.037|1|||
1119|Doperwten extra fijn natriumarm blik/glas||51|4|0|0.1|4.7|||groente
1127|Sap citroen- vers|Citroensap|47|0.4|0|0.003|0.3|2||fris
1132|Sap tomatengroenten-|Tomatengroentensap|21|1|0|0.912|0.4|||fris
1133|Champignon natriumarm blik/glas||18|2.1|0.1|0.06|2.8|||groente
1134|Kruidenbitter Berenburg||189|0|0|0|0|0|27|alcohol
1136|Andijvie diepvries onbereid||9|1|0|0.072|1.7|||groente
1139|Doperwten m wortelen diepvries onbereid||58|3.8|0.1|0.025|5.2|0||groente
1141|Groentemix Mexico Melange diepvries onbereid||85|4.5|0.1|0.025|5.3|0||groente
1143|Bonen snij- diepvries onbereid|Snijbonen diepvries onbereid|28|1.9|0|0.028|2.7|||groente
1144|Groente soep- diepvries onbereid|Soepgroente diepvries onbereid|25|2|0|0.062|2.6|||groente
1146|Spinazie gesneden diepvries onbereid||20|2.3|0|0.068|2.1|||groente
1147|Spruitjes diepvries gekookt||47|2.3|0.1|0.018|4.5|0||groente
1148|Bonen tuin- diepvries onbereid|Tuinbonen diepvries onbereid|87|7.5|0.1|0.007|7.3|||groente
1150|Aardappelschijfjes/-partjes ed diepvries onbereid|Aardappelpartjes/-schijfjes ed diepvries onbereid|134|2.5|0.4|0.1|2.5|0.6||
1151|Vleeswaren >30 g vet gem||393|16.4|13|2.982|0.5|||
1152|Worst salami||392|18.7|13.2|3.373|0|0.8||
1155|Gehakt gebraden (vleeswaar)|Gebraden gehakt (vleeswaar)|304|12.8|7.5|2.377|0.3|2||
1156|Sap tomatengroenten- natriumarm|Tomatengroentensap natriumarm|21|1|0|0.055|0.4|||fris
1157|Augurk zoetzuur natriumarm||17|1.1|0|0.1|0.9|||
1158|Ui zilver- zoetzuur natriumarm glas|Zilveruitjes zoetzuur glas natriumarm|21|1|0|0.1|2.7|||
1159|Ui zilver- zoetzuur z suiker glas|Zilveruitjes zoetzuur suikervrij|21|1|0|0.838|2.7|0||
1160|Augurk zoetzuur z suiker||14|1.2|0.1|0.693|1.2|||
1161|Komkommerschijven zoetzuur glas||9|0.7|0|1|0.9|||
1162|Worst gekookte|Gelderse gekookte worst/kookworst|357|11.3|11.9|2.235|0|1.1||
1171|Vleeswaren 20-30 g vet gem||310|13.7|8.7|2.337|0.2|||
1172|Vleeswaren 10-20 g vet gem||213|14.9|4.6|2.12|0.3|||
1182|Appelmoes z suiker blik/glas|Appelpuree/appelcompote suikervrij blik/glas|48|0.2|0|0.003|1.4|0||fruit
1187|Bamboespruiten blik/glas||33|2|0|0.01|0.5|0||groente
1211|Vleeswaren <10 g vet gem||144|18.4|2|2.357|0.2|0.9||
1212|Zout mineraal- natriumarm LoSalt|Mineraalzout natriumarm Losalt|0|0|0|32.75|0|0||
1213|Ketjap zout|Ketjap asin/Sojasaus zout|211|2.8|0|13.6|0|49||
1214|Ketjap zoet natriumarm|Ketjap manis natriumarm/Sojasaus zoet natriumarm|238|4.5|0|0.2|0.1|55||
1215|Ketjap zoet|Ketjap manis/Sojasaus zoet|234|3.5|0|7.103|0|55||
1216|Smaakversterker mononatriumglutamaat Ve-tsin||0|0|0|35|0|||
1220|Basilicum gedroogd||244|23|2.2|0.19|37.7|||
1221|Chilipoeder||373|12|2.9|0.075|22|||
1223|Kerrie djawa||370|12|1.6|0.13|25|||
1224|Kervel gedroogd||303|23|0|0.208|11.3|||
1225|Peper cayenne- rood|Cayennepeper rode|379|12|3.5|0.075|24.9|||
1226|Majoraan gedroogd|Marjolein gedroogd|319|13|0.7|0.193|18.1|||
1227|Mosterd natriumarm||126|6.5|0.5|0.062|1|||
1228|Oregano gedroogd||360|11|2.1|0.037|15|||
1229|Paprikapoeder||359|15|1.7|0.085|20.9|||
1230|Peterselie gedroogd||309|22|0.4|0.45|10.3|||
1231|Rozemarijn gedroogd||374|5|0.7|0.125|17.6|||
1232|Sambal oelek||36|1.6|0.1|11.4|1.9|1.8||
1233|Sambal oelek natriumarm||50|3|0|0.125|1.9|||
1234|Sambal gebakken||250|4.4|3.6|7.26|1.9|6.2||
1235|Selderij blad- vers||16|1|0|0.2|1.8|||
1236|Serehpoeder|Citroengras poeder|216|5|1.4|0.05|24.4|||
1238|Worst lever- hausmacher|Leverworst hausmacher|266|15.4|6.3|1.802|0|||
1239|Worst smeerlever-|Smeerleverworst|319|12.3|9.9|1.7|0.3|0.2||
1242|Vruchten op eigen sap blik/glas|Vruchten op sap blik/glas|48|0.6|0|0.003|1.7|0||fruit
1253|Knackebrod vezelrijk|Cracker knackebrod vezelrijk|350|13|1|1.238|23.9|0.7||
1255|Makreel in water blik||257|18.6|4.7|1.04|0|||
1256|Marsepein||420|5.3|1|0.033|2.2|59.7||
1260|Mayonaiseproduct m yoghurt|Yofresh/Mayonaise met yoghurt|281|0.9|2.4|1.7|0.3|6.1||
1278|Babyvoeding maaltijd 6 mnd|Olvarit e.d. maaltijd 6 mnd|72|3.3|0.8|0.098|1.9|||
1279|Kindervoeding maaltijd 15 mnd|Olvarit e.d. maaltijd 15 mnd|70|3.6|0.4|0.143|1.5|||
1280|Babyvoeding fruit 4 mnd|Olvarit e.d. fruithapje/moes/puree 4 mnd|58|0.5|0|0.007|1.8|||fruit
1281|Babyvoeding groente 4 mnd|Olvarit e.d. groentehapje/moes/puree 4 mnd|50|1.3|0|0.04|2.3|||groente
1294|Vruchtendrank m zuivel Taksi m suiker|Limonade vruchten-/frisdrank Taksi m suiker|32|0.1|0|0.03|0|7.9||fris
1297|Spek rook- vet bereid|Spekblokjes vet bereid|505|25|17.4|2.94|0|||
1302|Kaas room- zachte Paturain|Roomkaas zachte Paturain/kaas verse Paturain|354|7|20.2|1.1|0|0||
1305|Kip z vel rauw||139|20.5|1.8|0.23|0|0||
1306|Kip soep- m vel rauw|Soepkip met vel rauw|247|19|5.5|0.175|0|0||
1310|Scholfilet gebakken/gestoofd||112|18.9|1.1|0.275|0|||
1311|Hagelslag chocolade- gem|Chocoladehagelslag gem|449|5.7|9.1|0.092|5.2|53.9||
1312|Cracker luchtige Cracottes natural||381|12|0.6|1.782|4.1|5.7||
1314|Ei kippen- gebakken|Kippeneieren gebakken|220|14.4|5.6|0.4|0|||
1315|Kabeljauwfilet gebakken/gestoofd||118|21.5|0.8|0.27|0|||
1317|Kip/bout z vel gegrild||188|28.5|2.3|0.23|0|||
1321|Biscuit haver- Liga HaverKick||397|5|0.8|0.33|4.7|12.8||
1326|Gehakt hoh rul gebakken|Half om half gehakt rul bereid|317|30.1|6.3|0.78|0.6|0||
1338|Ontbijtproduct Olvarit pap tarwe en rogge 8+ mnd|Ontbijtgranen Olvarit pap licht volkoren 8+ mnd|376|11.6|0.3|0.01|11.1|4.3||
1356|Biscuit meergranen- Liga Evergreen ov smaken||387|6.4|0.6|0.34|6.3|13||
1361|Tarwebrood wit Turks|Turks brood wit/pide/somun|250|8.5|0.3|1.193|3|0||
1364|Turks fruit|Turkisch delight/helva/lokum|372|0|0|0.062|0.3|69||
1365|Baklava|Gebak noten-honing|461|10.4|8.7|0.372|1|29||
1366|Tulumba tatlisi gefrituurde soesjes Turks|Turkse soesjes in suikerstroop tulumba tatlisi|391|4.4|3.3|0.133|1.1|31.9||
1367|Worst droge sucuk Turks||446|20.4|14.7|3.805|0|0||
1368|Worst salam Turks||271|14.8|8.1|2.755|0|0||
1369|Kikkererwten geroosterd leblebi Turks||400|21.3|0.9||13.7|||
1370|Druivenblad glas||33|3.3|0|17.895|6.3|0||groente
1371|Tafelzuur tursu Turks||24|0.6|0|2.468|2.9|||groente
1375|Gehakt runder- kofte Turks bereid|Turkse kofte rundergehakt bereid|251|25.8|4.3|1.835|0.7|||
1376|Gehakt schapen- kofte Turks bereid|Turkse kofte schapengehakt bereid|203|22.6|4.5|1.968|0.9|||
1377|Groenteschotel m vlees turlu Turks bereid||74|4.1|0.8|0.865|1.9|||
1380|Dessert soja- verrijkt m calcium en vitamines|Sojadessert/Plantaardige alternatief voor vla|85|3.1|0.3|0.138|0.9|10.5||
1381|Drink soja- m suiker verrijkt m calcium en vitamines|Sojadrink gezoet verrijkt m calcium en vitamines|37|3|0.2|0.08|0.4|2.8||vocht
1382|Kaas 30+ gem|Kaas 30+ Milner/Beemster/Linessa e.d.|280|30.1|11.6|1.69|0|0||
1389|Drop gem||333|8.4|0.3|0.315|1.5|49.9||
1390|Gehaktbal runder- m ei gebakken|Rundergehaktbal met ei gebakken|308|27|5.7|0.515|0.6|0||
1391|Spek mager bereid||424|25.7|11.6|0.255|0|||
1392|Kipfilet bereid||158|30.9|1.4|0.133|0|||
1393|Ui gebakken in plantaardige olie|Uien gebakken|58|1.3|0.6|0.068|2.2|||groente
1395|Roggebrood volkoren/roggetarwebrood bruin gem|Roggebrood donker en licht gem|196|5.8|0.2|0.743|8.2|0||
1397|Tomaat gestoofd|Tomaten gestoofd|59|0.9|1|0.005|1.3|||groente
1398|Kool boeren- glas|Boerenkool glas|25|2.4|0.1|0.25|3|0||groente
1399|Sla ijsberg- rauw|Ijsbergsla rauw|14|1|0.1|0.043|1.2|0||groente
1400|Runderbiefstuk rauw||108|22.9|0.7|0.125|0|0||
1401|Runderbiefstuk v de haas rauw|Rundertournedos rauw/Ossenhaas rauw|116|23.7|0.9|0.125|0|0||
1402|Runderentrecote rauw||165|23|3.5|0.135|0|0||
1404|Runderbaklappen rauw||103|21.2|0.8|0.143|0|0||
1405|Gehakt runder- rauw|Rundergehakt rauw|225|18.9|7|0.275|0.3|0||
1406|Runderklapstuk rauw||137|19.8|2.7|0.158|0|0||
1407|Lever runder- rauw|Runderlever rauw|129|21|1.9|0.188|0|0||
1408|Runderpoulet rauw||106|22.1|0.8|0.168|0|0||
1409|Runderrollade rauw|Runder lenderollade rauw|109|23.2|0.7|0.978|0.3|0||
1410|Runderrosbief rauw||122|22.9|1.3|0.125|0|0||
1411|Runderschenkel rauw||117|22.6|1.2|0.125|0|0||
1412|Runderriblappen rauw||166|20.1|4.2|0.158|0|0||
1413|Runder doorregen lappen rauw||147|20.6|2.8|0.168|0|0||
1414|Rundersukadelappen rauw||135|21.3|2.2|0.175|0|0||
1415|Rundertartaar rauw||137|21.1|2.4|0.21|0.1|0||
1416|Rundertong rauw||188|17.3|5.6|0.2|0|0||
1417|Varkensbraadworst rauw|Varkenssaucijs rauw|226|16.8|6.4|1.607|0.3|0.5||
1418|Varkensfiletlappen rauw||128|23.3|1.5|0.128|0|0||
1419|Varkensfricandeau rauw|Fricandeau varkens- rauw|120|22.9|1.2|0.135|0|0||
1420|Varkenshamlappen rauw||114|22.2|0.9|0.135|0|0||
1421|Gehakt varkens- rauw|Varkensgehakt rauw|177|20.1|3.6|0.46|0|0||
1422|Varkenshaas rauw||105|22.4|0.8|0.228|0|0||
1423|Varkenshamschijf rauw||191|19.8|4.6|0.155|0|0||
1424|Varkenshaaskarbonade rauw||156|23.2|2.8|0.128|0|0||
1425|Varkensschouderkarbonade rauw||186|19.1|4.7|0.155|0|0||
1426|Lever varkens- rauw|Varkenslever rauw|129|21.3|1.8|0.285|0|0||
1427|Varkenskrabbetjes rauw||250|18.3|7.4|0.155|0|0||
1429|Varkensoester rauw||115|23.5|0.9|0.135|0|0||
1430|Varkensschouderlappen rauw||133|20.7|2.1|0.15|0|0||
1431|Vink sla- rauw|Slavink rauw|266|15.3|8.1|1.633|0.4|1.3||
1432|Speklap rauw||320|16.5|10.7|0.16|0|0||
1434|Gehakt hoh rauw|Half om half gehakt rauw|233|19.2|6.9|0.443|0.3|0||
1435|Hamburger rauw||239|16.8|7.5|1.895|0.6|0.9||
1436|Kalfsentrecote rauw||150|21.4|2.7|0.133|0|0||
1437|Vink kalfs- rauw|Blinde vink kalfs- rauw/kalfsvink rauw|159|20.7|3.1|1.498|0|0||
1438|Kalfsfricandeau rauw||111|22|0.7|0.13|0|0||
1439|Lever kalfs- rauw|Kalfslever rauw|108|17.7|1.4|0.177|0|0||
1440|Kalfsschenkel rauw||112|21.3|0.9|0.125|0|||
1441|Kalfstong rauw||168|17.6|4.6|0.233|0|0||
1442|Kalfszwezerik rauw||89|18.4|0.7|0.188|0|0||
1443|Lamsbout rauw||174|19.2|4.4|0.145|0|0||
1444|Gehakt lams-/schapen- rauw|Lamsgehakt/schapengehakt rauw|218|19.3|7.1|0.173|0|0||
1445|Lamskarbonade rauw|Lamskotelet rauw|223|19.2|7.4|0.14|0|0||
1446|Lamszadel rauw||256|18.6|9.7|0.14|0|0||
1447|Lamsschouder rauw||187|20|5.4|0.158|0|0||
1450|Chocolade puur suikervrij|Suikervrije pure chocolade|454|5.3|20|0.04|14.7|0||
1451|Chocolade melk- m hazelnoten z suiker|Suikervrije melkchocolade m hazelnoten|498|8.9|17.1|0.23|8|0||
1454|Biet rode zoetzuur glas|Rode bieten zoetzuur glas/Kroten zoetzuur glas|37|0.5|0|0.44|1.8|2||
1455|Aardappelpureepoeder gem||368|8.6|2.9|0.775|6.3|0||
1456|Frites voorgebakken diepvries onbereid|Patat/friet voorgebakken diepvries onbereid|146|2.3|0.4|0.085|2.5|0.4||
1457|Aardappelen gebakken||119|1.8|2|0.08|1.5|||
1458|Seitan gekruid|Seitan vegetarisch product|198|28.4|0.7|1.633|2.1|0||
1459|Tarwekrentenbrood volkoren|Krentenbrood volkoren|253|9.3|0.4|0.772|7.1|0||
1460|Koek ontbijt- gember|Ontbijtkoek met gember/Gemberkoek|318|2.7|0.4|0.475|2.6|38.9||
1461|Pasta sesam- tahin m toegevoegd zout|Sesampasta tahin|585|21.9|7.6|0.902|12.4|0||
1462|Sap ananas-|Ananassap|47|0.5|0|0.052|0.3|10.8||fris
1463|Vruchtendrank 2 of meer vruchten|Multivruchtendrank/duodrank|43|0.2|0|0|0.1|10.7||fris
1464|Melk chocolade- halfvolle|Chocolademelk halfvolle|76|3.3|1|0.12|0.5|6.4||fris
1465|Likeur <15 vol% alc|Likoret e.d.|200|0|0|0|0|29|12|alcohol
1466|Likeur >25 vol% alc|Amaretto e.d./Grand marnier e.d./Cointreau e.d.|291|0|0|0|0|29|25|alcohol
1468|Bier zwaar >7 vol% alcohol||64|0.5|0|0.005|0.3|0.1|6.3|alcohol
1469|Room banketbakkers-|Banketbakkersroom/gele room|143|3.6|2.1|0.125|0.2|13.6||
1470|Berliner bol||293|5.3|3.1|0.62|1.7|16.9||
1471|Biscuit m chocolade|Chocoladebiscuit|479|7.3|11.2|0.667|3.2|27||
1472|Creme au beurre|Botercreme|567|0.6|29.6|0.015|0|39.6||
1473|Donut ongevuld||358|6|4.3|0.7|1.1|4.8||
1474|IJs water-|Waterijs|75|0.2|0|0.005|0.2|17||
1475|Soes slagroom-|Slagroomsoes|283|4.1|12.9|0.365|0.4|6.4||
1476|Taart schuim- m creme au beurre|Schuimtaart/schuimgebak m creme au buerre|391|4.6|6.7|0.145|1|48.1||
1477|Koekje suikervrij||433|6.6|10|0.517|3.4|0||
1478|Vlaai kruimel- m vruchten|Kruimelvlaai|199|3.3|2.6|0.348|1.7|10.6||
1479|Taart Mon Chou-|Gebak mon chou|330|2.5|12|0.27|1.2|21.1||
1480|Koekje PiM's sinaasappel|Lu pim's original|373|3.6|6.3|0.4|2.9|30||
1481|Wafel rijst- naturel m (zee)zout|Rijstwafel naturel met (zee)zout|392|7.8|0.7|0.41|3.5|0||
1483|Stamppot boerenkool z vlees bereid|Boerenkoolstamppot z vlees bereid|82|1.9|1|0.043|2|||
1484|Uitjes gebakken kant-en-klaar|Fruitjes kant-en-klaar|590|6|21.4|1.075|4.9|0||groente
1485|Stamppot wortel/ui z vlees bereid|Hutspot z vlees bereid|63|1.1|0.6|0.05|1.9|||
1486|Stamppot zuurkool z vlees bereid|Zuurkoolstamppot z vlees bereid|68|1.5|0.9|0.238|1.8|||
1487|Kaas Brie 60+||369|17|21.5|1.177|0|0||
1488|Kaassouffle diepvries onbereid||304|8.1|7.5|1.69|1.1|0||
1489|Kaas verse light 8% vet|Kaas verse light boursin/paturain e.d.|132|11.3|4.9|1.475|0|0||
1491|Lasagne bolognese koelverse maaltijd|Lasagne met vlees en saus koelverse maaltijd|162|9|2.8|0.775|1|||
1492|Jus gem ongebonden bereid z juspoeder||340|0.2|3.7|0.383|0|||
1493|Taart hartige v brooddeeg m groente/kaas/ei|Quiche v brooddeeg m groente/kaas/ei|159|7.9|3.6|1.012|1.4|0||
1496|Salade vis- lunch/borrel|Vissalade lunch/borrel|304|8.6|3.5|1.542|0.3|4.1||
1497|Salade ham-prei- lunch/borrel|Ham-preisalade lunch/borrel|243|3.6|2.8|1.268|1.9|4||
1498|Salade kip-kerrie- lunch/borrel|Kip-kerriesalade lunch/borrel|285|8.8|3.7|1.19|1.8|4.2||
1499|Salade ei- lunch/borrel|Eiersalade/eisalade lunch/borrel|255|7.3|4|1.135|1.3|2.5||
1501|Mix kruiden- m gedroogde groente onbereid|Mix voor macaroni/spaghetti/chili con carne e.d.|311|9.5|0.7|13.433|5.2|32.7||
1502|Yoghurt halfvolle||50|4.2|0.9|0.128|0|0||
1505|Chips light naturel||490|7.3|5.8|1.425|4.2|0||
1506|Soesje kaas-|Kaassoesje|317|6|16.4|0.55|0.5|0||
1507|Borstplaat room-||346|0.7|2|0.025|0|78.2||
1508|Bonbon||512|5.5|14.8|0.1|3.3|50.1||
1509|Mueslireep m chocolade|Chocolademueslireep|472|7.9|9.4|0.532|5.8|26.7||
1512|Schnitzel vegetarisch obv soja/tarwe onbereid verrijkt m ijzer en vit B12||192|15.5|1.3|1.34|4.7|1.3||
1515|Saus op basis roux bereid||84|2.4|2.4|0.343|0.2|0||
1516|Saus op basis groentenat/melk bereid z vet||46|2.2|0.6|0.295|0.1|||
1517|Saus op basis pakje <3% vet bereid||62|1.7|0.2|1.308|0.2|6||
1518|Saus op basis pakje >3% vet bereid||76|1.2|0.7|1.325|0.2|2.3||
1519|Bier alcoholvrij <0,1 vol% alcohol|Maltbier|26|0.3|0|0.003|0.1|0||vocht
1520|Bier alcoholarm 0,1-1,2 vol% alcohol||22|0.3|0|0.003|0.3|0.9|0.4|vocht
1521|Limonade vruchten- light|Frisdrank light sinas, cassis, bitter lemon e.d.|3|0|0|0.028|0|0.7||vocht
1522|Frisdrank light z cafeine|Cola light z cafeine/7-up e.d. light/tonic light|0|0|0|0.022|0|0||vocht
1523|Frisdrank light m cafeine|Cola light m cafeine|0|0|0|0.02|0|0||vocht
1524|Saus tomaten- kant-en-klaar glas|Tomatensaus kant-en-klaar|68|1.6|0.5|0.828|1.8|1||
1528|Bouillon v blokje bereid||5|0.1|0.1|0.993|0|0.1||
1530|Boterproduct halfvolle||337|0.3|24.4|0.362|0|0||
1531|Stamppot rauwe andijvie z vlees bereid|Andijviestamppot z vlees bereid|65|1.9|0.1|0.033|1.5|||
1533|Taart hartige v bladerdeeg m groente/kaas/ei|Quiche v bladerdeeg  m groente/kaas/ei|215|8.7|5.1|1.325|1.1|||
1536|Runderbiefstuk bereid||146|29.3|0.9|0.133|0|||
1538|Runderentrecote bereid||192|31|2.7|0.147|0|||
1539|Runderbaklappen bereid||140|27.5|0.8|0.168|0.2|||
1540|Gehakt runder- rul gebakken|Rundergehakt rul bereid|331|30.4|6.6|0.455|0|0||
1541|Runderklapstuk bereid||187|29.6|2.7|0.195|0.1|||
1542|Lever runder- bereid|Runderlever bereid|161|28.1|1.7|0.225|0.2|||
1543|Runderpoulet bereid||216|30.9|1.6|0.242|0.1|||
1544|Runderrollade gebakken|Runder lenderollade bereid|157|33.5|0.7|0.807|0.5|0||
1545|Runderrosbief bereid||156|27.2|1.3|0.263|0|0.2||
1546|Runderschenkel bereid||140|27.5|0.8|0.125|0.2|||
1547|Runderriblappen bereid||230|34.1|4.2|0.158|0|||
1548|Runder doorregen lappen bereid||212|34.6|3|0.155|0|||
1549|Rundersukadelappen bereid||189|33.4|2.1|0.163|0|||
1550|Rundertartaar bereid||186|30.1|2.5|0.263|0|||
1551|Varkensbraadworst bereid|Varkenssaucijs bereid|246|22.4|5.9|1.83|0|||
1552|Varkensfiletlappen bereid||157|28.7|1.4|0.143|0.1|||
1553|Varkensfricandeau bereid||158|31.2|1|0.135|0|||
1554|Varkenshamlappen bereid||167|31.1|1.4|0.155|0|||
1555|Gehakt varkens- gebakken|Varkensgehakt bereid|243|26.4|3.3|0.618|0.1|||
1556|Varkenshaas bereid||142|28.7|0.8|0.258|0.1|||
1557|Varkenshamschijf bereid||308|37.1|5.9|0.155|0|||
1558|Varkenshaaskarbonade bereid||179|28.5|2.5|0.143|0.1|||
1559|Varkensschouderkarbonade bereid||308|37.1|6|0.238|0|||
1560|Lever varkens- bereid|Varkenslever bereid|164|27.9|1.6|0.328|0.1|0||
1561|Varkenskrabbetjes bereid||246|22.4|6|0.155|0|||
1563|Varkensoester bereid||142|28.7|0.8|0.135|0.1|||
1564|Varkensschouderlappen bereid||170|27.6|2.1|0.18|0|||
1565|Vink sla- gebakken|Slavink bereid|277|20.7|7.7|1.897|0|||
1568|Gehaktbal hoh m ei gebakken|Half om half gehaktbal bereid|262|20.5|5.4|0.785|1.1|0||
1569|Hamburger bereid||255|22.5|7|1.988|0.1|||
1570|Kalfsentrecote bereid||166|27.5|2|0.147|0|||
1571|Vink kalfs- gebakken|Blinde vink kalfs- bereid/kalfsvink bereid|186|30.1|2.5|1.723|0|||
1572|Kalfsfricandeau bereid||121|25.2|0.6|0.138|0|||
1573|Lever kalfs- bereid|Kalfslever bereid|172|27.9|1.9|0.177|0.1|||
1574|Kalfsschenkel bereid||140|27.5|0.7|0.168|0.2|||
1575|Lamsbout bereid||256|25.6|7.7|0.145|0|||
1576|Gehakt lams- gebakken|Lamsgehakt bereid|252|30.4|6.5|0.173|0|||
1577|Lamskarbonade bereid|Lamskotelet bereid|350|25.8|12.5|0.14|0|||
1578|Lamszadel bereid||308|24.7|11.2|0.14|0|||
1579|Lamsschouder bereid||284|27.9|8.7|0.158|0|||
1583|Mosselen gebakken/gefrituurd in plantaardige olie||268|17.2|3.7|0.968|0|||
1584|Inktvisringen gefrituurd in plantaardige olie||440|26.2|6|0.463|0.2|2.1||
1585|Heilbot gerookt||211|19.4|2.1|1.015|0|0||
1586|Makreelfilet gerookt||301|21.1|5.2|1.865|0|0||
1587|Zalm kweek- rauw||179|20|2.3|0.115|0|0||
1588|Ansjovis in olie blik||208|25|2.2|15.238|0.1|0||
1589|Tonijn in olie blik||206|27|1.4|0.983|0.1|0||
1590|Tonijn in water blik||109|24.9|0.3|0.68|0|0||
1595|Chili con carne||134|8.3|1.6|0.273|4.3|||
1599|Fructosepoeder||396|0|0|0|0|99||
1601|Gehaktbal runder- z ei gebakken|Rundergehaktbal z ei gebakken|304|26.5|5.6|0.5|0.6|0||
1605|Bokking gestoomd|Warm gerookte haring|231|20.8|3.8|0.47|0|||
1607|Sprotfilet gerookt||212|19.9|5.1|4.07|0|||
1608|Makreel bereid in magnetron z toev||248|24.4|5|0.383|0|0||
1609|Makreel in olie blik||267|20|4.2|1.05|0.1|0||
1610|Zalm kweek- bereid in magnetron z toev||220|25.2|2.7|0.133|0|0||
1611|Forel bereid in magnetron z toev||140|24.5|1|0.185|0|||
1612|Forel regenboog- bereid in magnetron z toev|Regenboogforel/zalmforel bereid in magnetron|167|23.7|1.3|0.22|0|||
1613|Kabeljauw bereid in magnetron z toev||98|23.5|0.1|0.27|0|||
1614|Schelvis bereid in magnetron z toev||100|22.3|0.2|0.182|0|0||
1615|Koolvis (Atlantisch) bereid in magnetron z toev||108|24.5|0.3|0.335|0|||
1616|Wijting bereid in magnetron z toev||101|22.1|0.3|0.275|0|||
1617|Schol bereid in magnetron z toev||140|29|0.6|0.275|0|||
1618|Schar/tongschar bereid in magnetron z toev||119|23.9|0.6|0.275|0|||
1619|Tong bereid in magnetron z toev||116|24.5|0.5|0.3|0|0||
1620|Bot bereid in magnetron z toev||106|21.9|0.6|0.3|0|||
1621|Poon bereid in magnetron z toev||171|26.1|1.8|0.195|0|||
1622|Baars rood- bereid in magnetron z toev|Roodbaars bereid in magnetron|128|22.3|1.1|0.868|0|0||
1623|Zeewolf bereid in magnetron z toev||127|25.2|0.6|0.355|0|0||
1624|Paling bereid in magnetron z toev||207|24.3|3.3|0.15|0|||
1625|Paling zee- bereid in magnetron z toev||199|24.3|2.4|0.15|0|||
1627|Kuit/hom gebakken||262|13.9|2.9|5.3|0.2|||
1628|Kuit/hom v bokking||155|24.5|2.2|5.3|0|||
1629|Kuit vis- gekleurd glas|Kaviaar surrogaat/viskuit gekleurd|126|19|2.1|5.3|0|||
1630|Mosselen in zuur glas||106|17.2|1|0.925|0|||
1631|Garnalen in water blik||115|24.3|0.6|1.617|0|0||
1632|Inktvis pijl- bereid in magnetron z toev||146|25.8|1.1|0.275|0|0||
1633|Kip m vel bereid||226|25.3|5|0.185|0|||
1634|Kipfilet rauw||109|23.3|0.6|0.133|0|0||
1635|Kip z vel bereid||183|27.3|3.1|0.23|0|||
1641|Kiprollade bereid||166|24|2.5|1.683|0|0||
1642|Kiprollade rauw||175|20.6|2.9|1.143|0|0||
1643|Kipnuggets bereid in oven||259|14.4|2.6|1.375|2.5|2||
1644|Kipnuggets bereid m frituurvet|Kipnuggets gefrituurd|277|17.5|3.2|1.185|2.5|||
1645|Kipburger gepaneerd bereid||307|14.5|6.2|1.89|0|||
1646|Varkenslappen bereid||204|29.8|3|0.15|0|||
1647|Varkensribkarbonade bereid|Varkenskotelet bereid|177|28.4|2.3|0.147|0.1|||
1650|Kaas geiten- verse|Geitenkaas naturel vers|207|13.4|10.7|0.998|0|0||
1651|Stroop gerstemout-|Gerstemoutstroop|283|4.4|0|0.12|0|53.3||
1652|Stroop maismout-|Maismoutstroop|287|2.3|0|0.125|0|53.8||
1653|Stroop rijstmout-|Rijstmoutstroop|292|0.3|0|0.035|0|44.5||
1655|Diksap geconcentreerd|Limonadesiroop diksap geconcentreerd|242|0.2|0|0.02|0.4|60||fris
1656|Sap wortel-|Wortelsap|29|0.4|0|0.092|0|6.4||fris
1657|Sap zuurkool-|Zuurkoolsap|7|0.7|0|0.698|0|0.7||fris
1663|Rundvlees <5 g vet rauw gem||108|22.6|0.8|0.147|0|0||
1664|Rundvlees >5 g vet rauw gem||218|18.4|6.4|0.78|0.4|||
1665|Rundvlees <10 g vet bereid gem||163|30.2|1.5|0.175|0|||
1666|Rundvlees >10 g vet bereid gem||290|26.9|6.3|1.012|0.1|||
1667|Varkensvlees <5 g vet rauw gem||126|21.8|1.1|0.465|0.3|||
1668|Varkensvlees 5-14 g vet rauw gem||165|20|3.4|0.438|0.3|0.2||
1669|Varkensvlees >15 g vet rauw gem||283|16.1|9.1|1.52|0.2|||
1670|Varkensvlees <10 g vet bereid gem||158|28.8|1.4|0.18|0.1|||
1671|Varkensvlees 10-19 g vet bereid gem||260|28.4|4.8|1.042|0|||
1672|Varkensvlees >19 g vet bereid gem||365|21.2|11.3|2.07|0.2|||
1673|Kalfsvlees <5 g vet gem rauw||105|22|0.6|0.147|0|0||
1674|Kalfsvlees >5 g vet gem rauw||159|20.4|3.2|1.312|0|||
1675|Lamsvlees >10 g vet rauw gem||221|19.3|7.3|0.165|0|0||
1676|Vlees <5 g vet excl lever rauw gem||113|22.8|0.8|0.217|0.1|||
1677|Vlees >5 g vet excl lever rauw gem||211|18.6|5.6|0.688|0.3|||
1678|Aardappelschijfjes diepvries gefrituurd in plantaardige olie|Aardappelpartjes/-schijfjes diepvries gefrituurd|229|3.1|2.1|0.085|3.2|||
1679|Frites oven- diepvries bereid in oven|Patat/ovenfriet diepvries bereid in oven|213|3.8|0.7|0.39|4.2|0.3||
1680|Aardappelkroketten diepvries bereid||239|3.4|1.3|1.165|2.2|||
1699|Koekje kaas-|Kaaskoekje/Kaaszoutje/Kaas-krakeling/stengel/bolletje|495|13.3|16.1|2.575|1.8|0||
1719|Melk halfvolle verrijkt m calcium|Calciumverrijkte melk halfvolle|46|3.4|1|0.098|0|0||vocht
1720|Vla volle overige smaken||87|2.1|1.7|0.113|0.5|3.5||
1721|Yoghurt vanille- halfvolle|Vanilleyoghurt halfvol|72|2.9|0.8|0.077|0.3|4.9||
1722|Pap griesmeel-|Griesmeelpap|93|3|1.9|0.14|0.1|4.8||
1723|Kaas 20+||246|34.5|7.8|1.708|0|0||
1724|Kaas 50+||380|22.9|20.9|1.775|0|0||
1725|Kaas gaten- Hollandse 45+|Hollandse gatenkaas Maasdammer/Leerdammer e.d.|370|27.6|18.6|1.35|0|0||
1726|Kaas 40+ Leidse/Friese nagel-|Nagelkaas friese/leidse 40+|341|27.3|16.7|2.245|0|0||
1764|Babyvoeding fruit 12 mnd|Olvarit e.d. fruithapje/moes/puree 12 mnd|64|0.6|0|0.04|1.6|0||fruit
1770|Kindervoeding maaltijd 18 mnd|Olvarit e.d. maaltijd 18 mnd|82|3.3|0.2|0.325|1.6|||
1771|Leverkaas/Berliner leverworst||319|12.3|9.5|2.225|0.2|0.3||
1772|Varkensfricandeau gebraden (vleeswaar)|Gebraden fricandeau (vleeswaar)|117|21.6|0.8|2.493|0.4|1.3||
1773|Zult zure|Zure zult/hoofdkaas|264|12.5|8.3|1.9|0|0||
1774|Worst tongen-|Tongenworst|247|17.2|6.7|2.218|0.1|2||
1775|Spek ontbijt- gegrild|Ontbijtspek gegrild|261|15.2|7.9|2.075|0|0.5||
1776|Ham achter- gegrild|Achterham gegrild|119|18.9|1.3|2.265|0.1|1.8||
1777|Ham been-|Beenham|127|18.3|1.7|2.033|0.1|1.2||
1779|Knackebrod volkoren|Cracker knackebrod volkoren|363|10.9|0.6|0.973|13.7|1.3||
1788|Varkensribkarbonade rauw|Varkenskotelet rauw|150|22.6|2.6|0.13|0|0||
1789|Varkensschnitzel ongepaneerd bereid||142|28.3|0.8|0.147|0.1|||
1790|Varkensschnitzel ongepaneerd rauw||109|22.6|0.8|0.13|0|0||
1791|Room spuitbus m suiker||305|2.3|18.3|0.075|0|7.9||
1802|Knackebrod Sandwich Wasa|Cracker knackebrod sandwich wasa|476|10.7|9.1|1.333|10.3|0||
1803|Saus oosterse kant-en-klaar glas/zak|Orientaalse saus kant-en-klaar glas/zak|64|1.5|0.1|1.36|0.7|11.3||
1808|Creme fraiche||293|2.6|19.6|0.092|0|0||
1809|Kaas 45+||357|25.4|17.8|1.8|0|0||
1810|Siroop vruchtenlimonade- Karvan Cevitam|Limonadesiroop/ranja Karvan Cevitam|177|0.1|0|0.018|0.1|44||fris
1811|Kousenband gekookt|Bonen kousenband gekookt|29|2.7|0|0.007|3.5|0||groente
1812|Nectarine||36|1|0|0.003|1.1|0||fruit
1813|Melkdrank Yakult original||66|1.3|0|0.04|0|8.3||
1832|Yoghurtdrank Vifit vruchten|Drinkyoghurt vifit vruchten|55|3.1|0.5|0.105|1|4.1||
1876|Salade komkommer- lunch/borrel|Komkommersalade lunch/borrel|238|0.8|1.9|0.9|0.5|5||
1877|Salade vlees- lunch/borrel|Vleessalade lunch/borrel|286|5|6|1.633|0.4|4.9||
1878|Vruchtendrank Roosvicee Multivit||36|0.1|0|0.025|0|8.5||fris
1879|Aroma strooi- natriumarm|Aromat e.d. smaakverfijner natriumarm|235|22.1|1.9|0.158|1.1|||
1883|Bouillonpoeder natriumarm||348|5.3|2.4|8.463|0.6|||
1885|Water gem|Kraanwater gem|0|0|0|0.005|0|0||vocht
1886|Chutney mango-|Mangochutney|215|0.7|0|3|1.4|46||
1887|Dadels vers|Verse dadels|139|1.5|0|0.018|3.6|0||fruit
1888|Carambola|Stervrucht/Sterfruit|37|0.5|0.1|0.005|1.7|||fruit
1889|Couscous rauw|Couscous onbereid|363|12|0.7|0.01|3.7|0||
1890|Gerst hele korrel rauw|Gerstekorrels onbereid|330|10.6|0.4|0.01|14.8|0||
1891|Mierikswortel rauw||80|4.5|0.1|0.02|7.5|0||
1892|Paksoi rauw||14|1|0|0.018|1.2|||groente
1893|Kaas Bel Paese||374|25.4|19.7|1.575|0|||
1894|Bonen kidney- rode gedroogd|Rode kidneybonen gedroogd|295|22.1|0.2|0.045|23.4|||
1895|Noten pecan- ongebrand ongezouten|Pecannoten ongezouten|721|9.2|6.2|0|9.6|0||
1896|Noten pistache- gezouten|Pistachenoten gezouten|592|23.8|5.6|1.65|9.5|0||
1897|Zeewier kelp rauw||47|1.7|0.2|0.583|1.3|0||groente
1898|Zeewier agar agar gedroogd||336|6.2|0.1|0.255|7.7|||
1899|Jacobsschelpen rauw||83|16.8|0.2|0.403|0|0||
1900|Geitenvlees rauw gem||103|20.6|0.7|0.205|0|||
1901|Nier varkens- rauw||86|15.5|0.9|0.5|0|||
1902|Nier runder- rauw||88|17.2|0.7|0.425|0|||
1903|Nier lams- rauw||91|17|0.9|0.375|0|||
1904|Groenten gekookt gem||30|1.7|0.1|0.072|2.4|0.1||groente
1905|Groenten rauw gem||20|1|0.1|0.022|1.4|0||groente
1906|Fruit vers incl citrus- gem||61|0.7|0.1|0.003|1.7|0||fruit
1907|Vleeswaren excl leverproducten gem||230|16.9|5.7|2.593|0.2|0.9||
1908|Vleeswaren <10 g vet excl leverprod gem||133|18.4|1.9|2.495|0.1|||
1909|Worst excl leverproducten gem||352|16.3|10.9|2.935|0.3|0.9||
1910|Vleeswaren 20-30 g vet excl leverprod gem||311|13.8|8.5|2.615|0.1|||
1911|Vleeswaren >30 g vet excl leverprod gem||395|17.6|12.3|3.155|0.3|||
1912|Saus Chinese zoetzure huishoudelijk bereid||32|0.4|0.1|0.955|0.2|2.7||
1913|Saus sate- huishoudelijk bereid m water m vet|Satesaus/pindasaus huish bereid m water m vet|295|8.7|3.7|1.205|3.2|6.2||
1914|Brooddeeg (bodem voor pizza/hartige taart) onbereid|Pizzabodem|231|5.6|0.9|0.517|2.3|0||
1915|Soes ongevuld||223|6|6.5|0.63|0.8|0||
1916|Room slag- geklopt m suiker|Slagroom geklopt m suiker|348|2|19.8|0.077|0|13.4||
1917|Vlaaibodem Limburgse||297|7.3|4.4|1.163|2.3|3.4||
1932|Sap sinaasappel- m vruchtvlees|Sinaasappelsap/jus d'orange m vruchtvlees|42|0.7|0|0|0.4|8.7||fris
1933|Sap tomatengroenten- Appelsientje Tomatientje|Tomatengroentensap Appelsientje Tomatientje|14|0.7|0|0.555|0.8|2.5||fris
1934|Sap tomaten- Appelsientje Zontomaat|Tomatensap Appelsientje Zontomaat|17|0.9|0|0.547|0.9|2.8||fris
1935|Noten gemengd gezouten||656|18.3|7.2|0.88|6.8|0||
1936|Kalkoenfilet rauw||110|24.8|0.3|0.125|0|0||
1937|Chips tortilla naturel|Maischips/mais-chips/tacoschelp/tortillachips|480|6.8|2.2|0.708|4.3|0||
1938|Saus sate- op basis pakje bereid|Satesaus/pindasaus op basis pakje bereid|148|4.2|0.8|2.132|1|4.7||
1939|Kaas blauwschimmel Gorgonzola||359|19.4|20.4|3.625|0|0||
1943|Zoutjes Japanse mix m pinda's||421|10.9|1.1|1.312|1.6|1.7||
1945|Broodje pudding-|Puddingbroodje|214|5.2|2.5|0.485|1.4|6.9||
1953|Plantaardig alternatief voor vruchten-/vanilleyoghurt obv soja m suiker verrijkt m calcium en vitamines|Yoghurtvariatie obv soja m vruchten/vanile|66|3.4|0.3|0.135|0.8|7.7||
1955|Kaas Mozzarella gemaakt v koemelk||253|18.7|12.7|1.2|0|0||
1956|Halvarineproduct Becel pro-activ||362|0.3|8.9|0.02|0.2|0||
1957|Vla slagroom-|Slagroomvla|120|2.7|3.5|0.118|0|7.6||
1958|Pap karnemelkse gorte-|Karnemelkse gortepap|53|3.6|0.3|0.098|0.3|0||
1961|Halvarineproduct Blue Band Goede Start||347|0.3|10.6|0.38|0|0||
1962|Hagelslag chocolade- melk|Chocoladehagelslag melk|455|6.3|9.4|0.128|3.7|55.7||
1963|Hagelslag chocolade- puur|Chocoladehagelslag pure|446|5.8|9|0.068|6.6|59.8||
1964|Pasta chocolade- melk|Chocoladepasta melk|570|2.4|9.1|0.095|0.5|61||
1965|Biscuit melk- Liga Milkbreak|Melkbsicuit Liga Milkbreak|444|9.2|1.2|0.88|3|17||
1969|Cake m roomboter||401|5.8|14.1|1.157|1|25.3||
1972|Koekje roomboter- gem|Roomboterkoekje|448|5.3|11.3|0.512|1.7|31.1||
1991|Ontbijtproduct Olvarit pap 8 granen 12+ mnd|Ontbijtgranen Olvarit pap 8 granen 12+ mnd|378|11.5|0.3|0.01|10.7|5.4||
1999|Ontbijtproduct Frosties Kellogg's|Ontbijtgranen Frosties Kellogg's|375|4.5|0.1|0.83|2|37||
2002|Ontbijtproduct Coco pops Kellogg's|Ontbijtgranen Coco Pops Kellogg's|386|6.3|1|0.65|3.8|17||
2004|Ontbijtproduct All-Bran Fruit 'n Fibre Kellogg's|Ontbijtgranen All-bran fruit 'n fibre Kellogg's|380|8|1.1|1|9|1.2||
2005|Ontbijtproduct Special K Original Kellogg's|Ontbijtgranen Special K original Kellogg's|392|8|0.3|0.84|6|15||
2006|Ontbijtproduct Smacks Kellogg's|Ontbijtgranen Smacks Kellogg's|377|7.1|0.5|0.02|5|34||
2007|Ontbijtproduct Honey pops Loops Kellogg's|Ontbijtgranen honey loops Kellogg's|396|9.3|0.8|0.64|7.5|22||
2009|Taart vruchten- v zandgebak|Vruchtengebak van zandtaartdeeg|248|3.1|4.8|0.362|1.7|11.2||
2010|Taart vruchten- v cakedeeg|Vruchtengebak van cakedeeg|197|2.6|3.8|0.297|1.6|||
2030|Gehakt fijn- vegetarisch obv mycoproteine onbereid|Quorn fijngehakt|95|14.1|0.4|0.085|6.5|||
2031|Stukjes vegetarisch obv mycoproteine onbereid|Quorn vegetarische stukjes|86|12.6|0.3|0.583|5.5|0||
2041|Sportdrank AA-Drink Isotone||23|0|0|0.122|0|5.4||fris
2042|Sportdrank hypertone m koolhydraten||59|0|0|0.02|0|14.5||fris
2047|Gehakt fijn- vegetarisch obv soja onbereid||148|20|0.2|1.3|8.9|2||
2048|Pinda's dry roasted|Aardnoten dry roasted|577|24|6.8|2|7|0||
2049|Rijst meergranen- rauw|Meergranenrijst onbereid|351|9|0.4|0.05|2.7|0||
2051|Ontbijtproduct Brinta Wake Up drinkontbijt|Ontbijtgranen Brinta Wake Up drinkontbijt|350|5.7|0.2|0.007|13.4|19.4||
2054|Babyvoeding maaltijd 12 mnd|Olvarit e.d. menu 12 mnd|72|3.6|0.6|0.16|1.6|||
2056|Babyvoeding fruit 6 mnd|Olvarit e.d. fruithapje/moes/puree 6 mnd|65|0.6|0|0.028|1.4|0||fruit
2057|Lamsvlees <10 g vet rauw gem||158|20.7|3.4|0.175|0|0||
2058|Schapenvlees <10 g vet gem rauw||160|20.5|4.2|0.175|0|||
2059|Halvarine 40% vet <17 g verz vetz gezouten||356|0.1|10.6|0.478|0.1|0||
2060|Halvarineproduct 35% vet <10g verz vetz ongezouten||320|0|8.3|0.007|0|0||
2063|Margarine 80% vet >24 g verz vetz gezouten||719|0.1|33.1|1.215|0|0||
2066|Bak- en braadvet vloeib 97% vet <17g verz vetz gezouten||878|0.5|9.5|0.983|0|0||
2067|Bak- en braadvet vast 97% vet >17 g verz vetz gezouten||873|0.3|48|0.81|0|0||
2068|Vet frituur- vloeibaar|Frituurvet vloeibaar|900|0|17.8|0|0|0||
2069|Vet frituur- vast|Frituurvet vast|900|0|52.6|0|0|0||
2072|Margarineproduct 60% vet <17 g verz vetz ongez||541|0.1|14.4|0|0|0||
2077|Margarine vloeibaar 80% vet <17 g verz vetz gezouten||735|0|8.6|1.035|0|0||
2079|Drinkontbijt Coolbest FruitOntbijt||53|0.8|0.1|0.003|1|9.2||fris
2081|Ontbijtproduct Cornflakes|Ontbijtgranen cornflakes|373|7.1|0.1|0.925|4|3.6||
2083|Mayonaiseproduct m olijfolie||642|1.1|8|0.81|0.1|1.5||
2086|IJsthee m suiker 5-<7 g KH|Frisdrank icetea 5-<7 g KH|25|0|0|0.103|0|6.1||fris
2087|IJsthee light|Frisdrank icetea light|2|0.1|0|0.075|0|0.2||vocht
2088|IJsthee m suiker en zoetstof|Frisdrank icetea m suiker en zoetstof|18|0.1|0|0.05|0|4||fris
2089|Struisvogelvlees rauw||121|22.9|0.9|0.203|0|0||
2090|Kip drumstick m vel rauw||147|19.1|2.3|0.215|0|0||
2106|Frites bereid m hard vet|Patat/friet bereid m hard vet|256|3.1|6.8|0.085|3.2|||
2107|Frites bereid m vloeibaar vet|Patat/friet gefrituurd in vlb vet/Frites snackbar|264|3.1|2.9|0.085|3.2|||
2108|Frites bereid gem|Patat/friet bereid gem|263|3.1|3.5|0.085|3.2|||
2109|Cassave gekookt|Maniokwortel gekookt|128|0.5|0.1|0.01|1.5|||
2110|Taro gekookt|Chinese tajer gekookt/Chinese tayer gekookt|102|1.2|0.1|0.007|3|||
2111|Yam gekookt||144|1.7|0.1|0.043|1.4|0||
2112|Aardappel zoete gekookt|Bataat zoete gekookt|63|1.7|0.1|0.092|2.7|0||
2113|Pompoen gekookt||14|0.6|0.1|0.005|1.1|0||groente
2134|Limonade vruchten- Dubbelfrisss|Frisdrank Dubbelfrisss|22|0|0|0.003|0|5.5||fris
2135|Limonade vruchten- Tintelfruit m suiker|Frisdrank Tintelfruit m suiker|22|0|0|0|0|5.3||fris
2137|Limonade vruchten- Tintelfruit light|Frisdrank light Tintelfruit|12|0|0|0|0|2.8||fris
2141|Mineraalwater m zoetstof|Frisdrank Crystal Clear e.d.|0|0|0|0.018|0|0||vocht
2142|Wijn witte zoete||96|0.2|0|0.033|0|5.9|10.2|alcohol
2144|Sap appel- verrijkt m vit C|Appelsap m vit c|45|0.2|0|0.003|0.1|10.7||fris
2147|Zoutjes Japanse mix z pinda's||387|8.5|0.3|1.525|0.8|1.9||
2157|Pasta volkoren gekookt|Macaroni/spaghetti volkoren gekookt|134|5.6|0.1|0.013|4.2|0||
2158|Couscous gekookt||121|4|0.2|0.005|1.2|0||
2159|Gierst gekookt||123|3.9|0.3|0.003|0.9|0||
2162|Cafe noir|Biscuit cafe noir|420|3.4|2.5|0.525|0.8|62.4||
2163|Zoutje mais- Bugles||537|6.3|2.6|2.163|1.8|3.9||
2173|Chips op basis v aardappelvlokken|Pringles e.d.|522|4.2|8.6|1.292|2.6|2.5||
2176|Pijnboompitten|Noten pijnboompitten|675|16.5|6.5|0.01|6.3|0||
2177|Basilicum vers||48|3.1|0.2|0.022|3.9|||
2178|Pesto groene||444|9|7.6|2.2|2.6|0||
2190|Brownie m noten|Chocoladecake brownie met noten|447|5.1|9.1|0.352|2.2|41.3||
2218|Sportdrank Extran Energy||43|0|0|0.022|0|||fris
2219|Sportdrank Extran Hydro||22|0|0|0.128|0|5||fris
2221|Biscuit baby- en dreumes- Bolletje||428|8.5|5.3|0.125|2|22||
2227|Biscuit fourre|Sandwichbiscuit|473|5.5|5.5|0.532|2|34.5||
2228|Koekje Scholiertje|Scholiertje melk/puur|493|6.3|15.5|0.575|3.6|35.7||
2229|Cracker VitaLU||445|12.3|5.1|1.88|8.4|0.3||
2231|Wafel rijst- m chocolade|Chocoladerijstwafel|502|6.8|15.1|0.125|4.6|24.3||
2232|Biscuit fruit-|Fruitbiscuit sultana e.d.|396|5.5|1.1|0.5|2.6|17.7||
2233|Koek ontbijt- m rozijnen|Ontbijtkoek met rozijnen|315|2.7|0.2|0.417|3.7|31.3||
2234|Graanreep Hero B'tween||444|6.9|9.6|0.453|4.6|29.5||
2235|Graanreep z suiker||339|7.3|6.2|0.367|4.9|0||
2237|Graanreep Special K Kellogg's||400|4.6|3.4|0.583|2.6|33.1||
2238|Graanreep m melk Kellogg's|Kellogg's reep rice krispies/frosties/coco pops|417|6|8.6|0.667|1.1|33.4||
2239|Mueslireep|Granenreep/havermoutreep|455|8.2|6.5|0.64|6|23.3||
2240|Melk geiten- volle|Geitenmelk volle|64|3.3|2.4|0.122|0|0||vocht
2241|Yoghurtsnack Breaker||102|3.4|2.3|0.105|0.6|9.9||
2244|Yoghurt room- m vruchten|Vruchtenyoghurt room-/roomyoghurt m vruchten|141|2.9|5.1|0.08|0.9|9.4||
2246|Kwark vruchten-/vanille- magere m zoetstof||47|7.2|0.1|0.115|0.3|0||
2248|Kwark vruchten- Danoontje|Vruchtenkwark danoontje|96|6.4|2|0.08|0.8|5.2||
2250|IJs Festini||100|0.2|0.2|0.005|0.8|16||
2251|IJs room/vanille- m chocoladecoating|Ijs met chocoladelaagje magnum ed|324|4.3|11.9|0.15|1|25.3||
2252|IJs room/vanille- m fruitcoating|Ijs met fruitlaagje Solero e.d.|134|1.5|2.1|0.105|0.2|17.8||
2254|Yoghurtdrank m zoetstof|Drinkyoghurt m zoetstof/optimel drink/arla zin|24|2.7|0|0.098|0|0||
2255|Yoghurtdrank m zoetstof Fristi|Drinkyoghurt fristi met zoetstof|24|1.8|0|0.12|2|0||
2257|Drinkontbijt Goede Morgen Vifit||55|3.4|0.5|0.1|1.1|2.3||
2258|Yoghurtdrank Actimel naturel|Drinkyoghurt Actimel naturel|70|3|1|0.1|0|6.5||
2261|Drink soja- Groeidrink 1-3+ Alpro|Dreumessojadrink Alpro groeidrink 1-3+|60|2.4|0.3|0.037|0.4|2.4||vocht
2262|Plantaardig alternatief voor room obv soja|Sojaroomalternatief soja keuken|161|2.2|3|0.133|0.5|0||
2264|Kaas 10+||187|32.2|4.1|2.163|0|||
2265|Melkdrank Yakult Balance||58|1.2|0|0.05|0|0||
2266|Chocolade witte|Witte chocolade|552|6.4|20|0.29|0|49.1||
2267|Vla magere m zoetstof||47|3.4|0|0.155|0.4|0||
2268|Creme fraiche halfvolle||165|3.1|9.8|0.107|0|0||
2271|Pasta glutenvrij rauw|Macaroni/spaghetti glutenvrij onbereid Schar e.d.|358|9|0.3|0.125|2.2|0||
2272|Taartbodem v biscuitdeeg||263|7.5|1.3|0.465|0.8|30.2||
2275|Room kook-|Kookroom|212|2.4|13.2|0.125|0.1|0||
2276|Room kook- light|Kookroom light|101|3.2|4.7|0.12|0|0||
2278|Yoghurt volle Activia m granen/muesli||104|3.6|2.4|0.11|2.3|8.7||
2279|Room kook- Blue Band Finesse voor koken|Kookroomproduct met plt vet finesse voor koken|160|2|4.8|0.098|0.3|0||
2287|Siroop vruchtenlimonade- m suiker en zoetstof 40-45 g KH|Limonadesiroop/ranja m suiker en zoetst 40-45 g KH|170|0|0|0.015|0|42.1||fris
2289|Siroop vruchtenlimonade- light|Limonadesiroop/ranja light|8|0|0|0.015|0.1|0.9||vocht
2290|Kokosmelk|Klappermelk|173|1.4|15.2|0.037|0.5|0||
2292|Snoepje suikervrij|Hoestbonbon/keelpastille/zuurtje suikervrij|240|1.1|1.4|0.205|0|0||
2293|Tomaat in blik|Tomaatblokjes in blik/tomaten hele in blik|24|1.1|0.1|0.05|0.7|0.8||groente
2296|Koolvis (Atlantisch) rauw||82|18|0.2|0.17|0|0||
2297|Tonijn rauw||101|23.7|0.2|0.118|0|0||
2298|Tong rauw (vis)||76|14.7|0.4|0.25|0|0||
2299|Tilapia rauw||86|17.9|0.5|0.13|0|0||
2300|Worst rook- magere gekookt|Magere rookworst gekookt|254|14|7.4|2.288|0|0.2||
2301|Worst rook- runder gekookt|Runderrookworst gekookt|240|13|7.9|2.333|0|0.2||
2302|Worst knak- magere blik/glas|Knakworst/Frankfurter/cocktailworstje mager|136|12|2.5|2|0.3|0.2||
2303|Worst gekookte magere|Gelderse gekookte worst magere/kookworst magere|221|14|6.2|2|0.1|||
2304|Worst cervelaat- magere||241|23|6.2|2.755|0|0.1||
2306|Worst boterham- magere|Boterhamworst magere|163|11.6|3.7|2.083|0|5.1||
2308|Yoghurtdrank Becel pro-activ|Drinkyoghurt becel pro-activ|45|3|0.3|0.1|1|0.4||
2311|Breezer||74|0|0|0.005|0|9.8|5|alcohol
2312|Roti v bloem (sada roti)|Surinaams gerecht roti|307|6.9|1.1|1.078|2.9|0||
2313|Rundvlees gezouten gekookt Surinaams|Surinaams zoutvlees gekookt|271|27.4|7.1|8.018|0|0||
2314|Erwten split- gele gekookt|Spliterwten gele gekookt|126|8.4|0.2|0.015|6.4|0||peul
2315|Pomtajer bereid z vet|Tajerknol bereid z vet/Pomtayer bereid z vet|99|3.4|0.1|0.043|7.2|0||
2316|Tajerblad bereid z vet|Tayerblad/boterblad|38|4.6|0|0.305|3.4|||groente
2317|Bruine bonen m rijst Surinaams|Surinaamse BB+R|147|7.7|1.1|0.445|3.3|||
2318|Roti v bloem en aardappel|Surinaams gerecht roti met aardappelvulling|218|4.9|0.7|0.647|2.4|||
2319|Saus m gele spilterwten Dahl Surinaams||151|7.7|0.7|0.188|6.2|||
2320|Ovenschotel m pomtajer Pom Surinaams||119|8.4|2.6|0.613|2.4|||
2321|Groente-vlees schotel Moksi-alesi Surinaams||123|7.8|0.8|1.315|1.9|||
2322|Aardappelpuree instant- bereid m halfvolle melk||96|4.1|0.8|0.273|1.1|||
2323|Aardappelpuree instant- bereid m water||71|1.7|1.1|0.08|1|||
2324|Aardappelpuree vers bereid m halfvolle melk z vet||74|2.3|0.3|0.035|1.2|||
2325|Aardappelen m schil gekookt gem||74|1.4|0.1|0.025|1.8|0||
2326|Aardappelkroketten diepvries onbereid||169|2.7|0.7|0.885|2.1|1.7||
2329|Koek ontbijt- minder suiker|Ontbijtkoek minder suiker|287|3.2|0.3|0.595|12|21.7||
2331|Bamigroenten gekookt|Bamigroente bereid zonder vet/Bamipakket gekookt|19|1.2|0|0.02|2.1|0||groente
2333|Gehakt rauw gem||222|19.3|6.4|0.37|0.2|0||
2334|Gehaktbal half-om-half m ei en paneermeel rauw|Gehaktbal half om half m ei en paneermeel rauw|237|18.3|6.2|0.468|0.8|0||
2335|Vlees gem excl lever rauw||181|19.9|4.1|0.545|0.2|0.2||
2336|Rundvlees gem rauw||201|19.1|5.5|0.682|0.3|0.2||
2337|Gehaktbal runder- m ei en paneermeel rauw|Rundergehaktbal  met ei en paneermeel rauw|230|18|6.3|0.32|0.8|0||
2339|Vink runder- rauw|Rundervink rauw|209|16.6|5.9|1.498|0.8|0.9||
2340|Varkensschnitzel gepaneerd rauw||142|20.6|0.9|1.042|1|2||
2341|Kipfilet gepaneerd rauw||131|21.5|0.8|0.21|0.6|0.3||
2342|Kipfilet omhuld m beslag rauw||115|21|0.7|0.135|0.2|0.4||
2343|Pudding gelatine-|Gelatinepudding|59|1.8|0|0.005|0|13||
2344|Varkens cordon bleu rauw||153|20.4|2.6|0.485|0.7|0.4||
2345|Pinda's suiker-|Suikerpinda's/gesuikerde pinda's/aardnoten|536|15.1|4.5|0|4.1|38.1||
2346|Sla gem rauw||16|1.6|0.1|0.043|1.4|0||groente
2347|Tortellini gekookt||155|7.7|1.3|0.51|1.3|0||
2348|Tarwebrood volkoren gem v fijn en grof m pompoenpitten|Volkorenbrood m pompoenpitten|275|13.4|1.7|0.848|6.9|0||
2349|Meergranenbrood gem v wit en bruin m zaden m extra lijnzaad|Lijnzaadbrood|287|13.1|1|0.897|9.6|0||
2350|Meergranenbrood gem v wit en bruin m zaden|Meergranenbrood m zaden gem|261|12.3|0.7|1.008|6.2|0||
2351|Tarwebrood wit gem v melk- en waterwit|Witbrood gem van melk- en waterwit|250|9.1|0.4|1.02|2.6|0||
2352|Tarwekrentenbrood wit m spijs|Krentenbrood wit met spijs|303|8.2|1|0.733|4.3|7.8||
2353|Tarwemueslibrood bruin/volkoren|Tarwebrood bruin/volkoren m noten en fruit/Mueslibrood bruin/volkoren|295|10.6|1.3|0.812|6.9|0||
2354|Tarwenotenbrood volkoren|Volkoren notenbrood|298|12.2|1.3|0.815|6.7|0||
2355|Tarwesuikerbrood wit|Suikerbrood wit|306|7.9|1|0.853|2.5|26||
2356|Tarwestokbrood wit m kaas en uien|Stokbrood wit kaas-uien|243|10|3.3|0.975|2.3|0||
2357|Tarwebrood volkoren gem v fijn en grof m zonnebloempitten|Volkorenbrood m zonnebloempitten|284|11.9|1.1|0.863|6.8|0||
2358|Tarwebrood wit gem v melk- en waterwit m zonnebloempitten|Witbrood gem van melk- en waterwit m zonnebloempitten|297|10.2|1.1|0.917|3.2|0||
2359|Wrap/tortilla obv tarwe naturel||298|8.5|0.7|1.15|4.1|0||
2360|Wafel rijst- m karamel|Karamelrijstwafel|394|5.5|0.5|0.5|1.4|27||
2362|Frikandel diepvries onbereid||235|13.1|5.5|2.13|1.7|1||
2363|Gehakt cordon bleu rauw||270|14.8|7.5|1.315|1.1|0.6||
2364|Kipschnitzel gepaneerd rauw||156|19.1|1.8|0.29|0.6|0.3||
2365|Kip cordon bleu rauw||150|22|2.5|0.487|0.5|0.3||
2367|Pindakaas light||535|18|6.2|0.575|25.8|0||
2369|Soepstengel||401|12.5|0.9|2.125|3.3|0||
2370|Zoutje luchtig maisbasis|Chipito's e.d./hamka's e.d./ringlings e.d.|518|7.5|7.8|1.843|1.1|3.4||
2371|Tiramisu||248|4.5|5.5|0.188|0.7|20.2|1.6|
2372|Rozijnen omhuld m chocolade melk-|Melkchocoladerozijnen|429|5|10.7|0.12|3.2|20||
2373|After eight|Chocolade m mint after eight|419|2.1|7.8|0.077|1|68.8||
2374|Chocolade melk- m rozijnen|Melkchocolade m rozijnen|501|6.2|17|0.152|3|32||
2375|Chocolade puur m hazelnoten|Pure chocolade m hazelnoten|565|9|16.5|0.02|7.6|30.8||
2376|Chocolade melk- m gepofte rijst|Melkchocolade m crisp|531|7.1|19|0.2|2.9|35.6||
2377|Tomaat gedroogd in olie blik/glas, uitgelekt|Tomaten gedroogd blik/glas in olie|197|4.4|1.5|1.35|8|0||
2378|Tomaat zongedroogd|Tomaten zongedroogde|331|14.1|0.5|5.147|12.3|0||
2379|Rozijnen gedroogd geweekt||258|2.5|0.1|0.052|3.1|0||
2380|Toffee m chocolade|Chocoladetoffee chocotoff e.d.|427|1.8|8.4|0.033|1.5|60.4||
2381|Pate smeer- magere|Smeerpate magere|187|9.7|2.5|2.132|0.3|||
2382|Tarwebrood bruin m zonnebloempitten|Bruinbrood m zonnebloempitten|287|10.9|1|0.912|5.2|0||
2383|Noga m chocolade||489|7.2|5.1|0.007|3.3|61.2||
2384|Drop m pepermunt|Schoolkrijtjes|375|2.8|0.1|0.12|0.3|82.8||
2385|Salmiakkogel/-lolly||375|1.2|0|0.088|0.3|68.3||
2386|Noga||469|6.5|1.1|0.005|2.1|70||
2387|Popcorn zoete gepoft z olie||389|9.9|0.4|0.005|3.8|||
2389|Siroop vruchtenlimonade- Albert Heijn|Limonadesiroop/ranja blik albert heijn|164|0.1|0|0|0.1|40.3||fris
2391|Cake marmer-|Marmercake|396|5.6|8.9|0.965|1.7|28.3||
2392|Cake appel- z roomboter|Appelcake|260|3.5|5.6|0.62|1.3|15.1||
2393|Cake rozijnen-|Rozijnencake|384|5.3|7.9|0.888|1.4|21.4||
2394|Soes bananen-|Bananensoes|245|3.5|10.4|0.29|0.7|5.2||
2395|Soes slagroom- m chocolade|Moorkop/Slagroomsoes met chocola|303|4.2|13.5|0.338|1|9.2||
2396|Taart chocolade- m slagroom|Chocoladegebak m slagroom|337|4.8|12.5|0.138|1.5|20.5||
2397|Koek ontbijt- m noten|Ontbijtkoek m noten|337|4|0.7|0.48|3.9|30.6||
2398|Koek ontbijt- m kandij|Ontbijtkoek m kandij/kandijkoek|312|2.8|0.2|0.425|2.6|36.8||
2399|Spekkoek m roomboter||422|5.3|20.9|0.427|0.3|20.2||
2400|Croissant chocolade-|Chocoladecroissant/Pain au chocolat|434|8.9|11.1|0.958|2.7|11.2||
2401|Koek m gelei/appelvulling|Appelkoek|398|3.3|7.8|0.557|1.5|29.7||
2402|Kappertjes||43|2.4|0.2|7.41|3.2|0||groente
2403|Koek Glace-|Roze koek|427|3.6|7|0.525|0.8|38.4||
2405|Koekje chocolate chip cookie|Chocoladezandkoekje/zandkoekje m chocolade|501|6.3|13.2|0.785|2.9|28.9||
2406|Koekje kinder- gem|Kinderkoekje gemiddeld|450|7.6|7.1|0.61|2.2|22.4||
2409|Sprits m chocolade||541|4.7|19.1|0.51|1.7|26.5||
2410|Schuimzoenen||439|2.2|3.8|0.043|3.4|51.5||
2412|Kletskop||492|5.7|11.3|0.033|2|43.6||
2413|Mergpijpje gevuld m cake en creme||457|2.7|11|0.21|0.6|28.6||
2416|IJs room- stracciatella||248|3.3|8.7|0.107|1.2|17.4||
2417|Koek oranje-|Oranjekoek|375|4.7|5.5|0.425|1.8|44||
2418|Saus warm vloeibaar kant-en-klaar <12% vet||91|1.3|1|1.15|0.1|1.4||
2419|Saus kaas- op basis roux bereid|Kaassaus|127|5.5|5.1|0.542|0.2|0||
2420|Saus warm vloeibaar kant-en-klaar >12% vet||195|1.2|2.9|1.528|0.2|1.5||
2422|Halvarineproduct Becel Omega-3 Plus||353|0.3|8.4|0.04|0|0||
2424|Hagelslag chocolade- wit|Chocoladehagelslag witte|455|5.5|8.1|0.25|0|69.4||
2425|Wafel galette-|Galette wafel|480|6.9|9|0.825|2|29.1||
2427|Schuddebuikjes Bolletje||486|5|9.5|0.878|3|30.1||
2428|Wafel melk-hazelnootchocolade Knoppers|Knoppers gevulde wafel|548|8.8|18.1|0.45|2.5|31.6||
2429|Cake m noten|Notencake|449|8.1|8.7|0.828|2.2|20.1||
2430|Beignet banaan-|Bananenbeignet|282|2.9|2.4|0.03|1.4|1.6||
2431|Taart slagroom- omhuld m marsepein|Gebak m marsepein/Chipolatataart|342|4.8|9|0.12|1.2|28.6||
2432|Taart noten-|Notengebak|467|7.6|11.4|0.31|2.5|23.8||
2433|Drink rijst- z suiker verrijkt m calcium en vitamines||53|0.3|0.1|0.092|0.2|0||vocht
2435|Frisdrank m suiker en zoetstof 2-<5 g KH z cafeine|Tonic/7-up e.d. m suiker en zoetstof 2-<5 g kh|12|0|0|0|0|2.7||fris
2436|Limonade vruchten- m suiker en zoetstof 4-6 g KH|Frisdrank met suiker en zoetstof 4-6 g KH|18|0|0|0.007|0|4.6||fris
2437|Limonade vruchten- Capri-Sun Multivitamin|Frisdrank Capri-Sun Multivitamin|20|0|0|0.003|0|4.9||fris
2441|Siroop vruchtenlimonade- bereid 1 op 7|Limonadesiroop/ranja verdund 1 op 7|28|0|0|0.005|0|6.9||fris
2444|Thee kruiden- oplos gezoet bereid|Kruidenthee oplos bereid gezoet/Oplosthee bereid gezoet|19|0|0|0|0|4.6||fris
2445|Saus boter-|Botersaus|180|0.6|12|0.738|0.2|0||
2447|Saus v halfvolle melk en maizena||57|3.3|0.9|0.103|0|0||
2449|Jus 25% vet ongebonden bereid m juspoeder||230|1|2.3|1.748|0.2|||
2450|Jus 50% vet ongebonden bereid m juspoeder||431|1.1|4.5|1.97|0.2|||
2451|Jus 25% vet gebonden bereid m juspoeder||233|1|2.2|1.7|0.2|0||
2452|Jus 25% vet gebonden bereid z juspoeder||223|0.1|2.3|0.242|0|||
2453|Jus 50% vet gebonden bereid z juspoeder||436|0.3|4.6|0.48|0|||
2454|Jus 75% vet gebonden bereid z juspoeder||650|0.4|6.9|0.718|0|||
2455|Saus Aardappel Anders gem||171|1.5|1.9|1.133|0.2|1.1||
2456|Jus 5% vet gebonden bereid z juspoeder||53|0|0.5|0.052|0|||
2457|Saus sate huishoudelijk bereid m hv melk z vet|Satesaus/pindasaus huish bereid m halfv melk z vet|297|10.2|3.7|1.275|3.3|6.4||
2458|Saus sate huishoudelijk bereid m water z vet||280|8.9|3.4|1.235|3.3|6.4||
2459|Jus 50% vet ongebonden bereid z juspoeder||439|0.3|4.8|0.492|0|0||
2460|Jus 75% vet ongebonden bereid z juspoeder||658|0.4|7.1|0.738|0|0||
2461|Jus 50% vet gebonden bereid m juspoeder||429|1.1|4.4|1.92|0.2|0||
2462|Jus 5% vet ongebonden bereid z juspoeder||44|0|0.5|0.052|0|0||
2466|Dressing vinaigrette-|Vinaigrettedressing|596|0.5|13.1|1.732|0.1|0||
2467|Saus frites- ca 13% olie|Fritessaus/slasaus/saus sla-/dressing ca 13% olie|158|0.3|1.9|1.275|0.8|3.1||
2468|Dressing honing/mosterd-|Honing-mosterd dressing|299|1.2|5|1.6|0|||
2470|Saus frites- 5% olie|Fritessaus 5% olie|100|0.8|0.8|1.9|5|2.9||
2471|Mayonaiseproduct ca 35% olie||338|0.5|3.2|1.2|0|5.6||
2472|Olie wok-|Wokolie|900|0|19.3|0|0|0||
2473|Pasta kruiden-/boemboe|Kruidenpasta/boemboe|306|4|3.9|4.303|1.7|17||
2476|Koffie cappuccino vers bereid||31|1.8|1.1|0.055|0|0||vocht
2477|Koffie cappuccino oplos- bereid|Oploscappuccino/instant cappuccino bereid|37|1.2|1|0.075|0.3|1.8||vocht
2478|Koffie cappuccino oplos- poeder|Oploscappuccino/instant cappuccino poeder|407|13.9|10.7|0.782|3.8|19.8||
2480|Energydrink Golden Power/Bullit/Freeway|Energiedrank golden power/bullit/Freeway|44|0.2|0|0.188|0|10.3||fris
2483|Vruchtendrank ACE|ACE-drank gem|44|0.2|0|0.1|0.1|10.9||fris
2487|Soep op groente- en vleesbasis kant-en-klaar blik/zak/pak|Groentesoep blik/zak/pak m vlees kant-en-klaar|41|2|0.8|0.81|0.7|||
2488|Soep op groente- en vleesbasis bereid pakje|Groentesoep pakje m vlees|18|0.6|0.3|0.74|0.3|||
2489|Pasta speculoos-|Speculoospasta/speculaaspasta|579|3.2|9.8|0.492|1|34.2||
2490|Vruchtendrank multivit 12vr nectar light||23|0.2|0|0.007|0.2|||fris
2491|Vruchtendrank m zoetstof 5-<8 g KH||28|0.1|0|0|0.2|6.6||fris
2493|Aardappelpureepoeder z melkpoeder z vet||364|7.9|0.1|1.15|7|0||
2495|Melk chocolade- m halfvolle melk en gezoete cacaopoeder|Chocolademelk van hv melk en gezoete cacaopoeder|78|3.5|1|0.118|0.6|7.3||
2496|Zuiveldrank Fruitmelk Campina||54|3.3|0.3|0.11|0|5.5||
2498|Tomaat gezeefd pak|Tomaten gezeefde pak|39|1.8|0.1|0.275|2|0||groente
2499|Aardappelpureepoeder m melkpoeder m vet||373|9.2|5.7|0.4|5.5|0||
2501|Yoghurt vruchten- halfvolle|Vruchtenyoghurt halfvol|79|4.2|1.1|0.118|0.1|6.7||
2503|Yoghurt Griekse volle||122|3.8|6.5|0.133|0|0||
2504|Kwark vruchten- volle|Vruchtenkwark vol|125|5.7|3.4|0.083|0.5|9||
2505|Fruit gedroogd op brandewijn|Boerenjongens/Boerenmeisjes|201|0.6|0|0.013|1.3|17.3|12.2|alcohol
2507|Sap multivruchten-|Multivruchtensap|47|0.4|0|0.005|0.3|10.2||fris
2513|Cider||55|0.1|0|0.01|0|6|4.1|alcohol
2514|Diksap bereid 1 op 13|Limonadesiroop diksap verdund|17|0|0|0.005|0|4.2||fris
2515|Vruchtendrank multivit nectar light Surango||21|0.2|0|0|0.1|4.9||fris
2516|Kaas smeer- 15+ Balans ERU|Smeerkaas ERU Balans|132|17.3|3.1|1.875|0|0||
2517|Kaas smeer- Kids ERU|Smeerkaas ERU Kids|169|15|6.2|1.875|0|0||
2518|Kaas geiten- hard|Geitenkaas hard|396|22.4|21.7|1.893|0|0||
2519|Vla halfvolle alle smaken||85|2.3|1.1|0.133|0.4|6.2||
2520|Pudding luchtige|Bavarois/Chipolatapudding|179|4.2|5|0.15|0.9|15||
2521|Pap lammetjes- bereid m volle melk|Lammetjespap bereid m volle melk|84|3.9|2|0.095|0.3|||
2522|Vlaflip dubbel- Campina||96|2.9|1.7|0.165|0.3|7.2||
2524|Peper Spaanse rauw|Chilipeper rauw|30|1.8|0|0.03|1.8|0||groente
2525|Vet frituur- horeca|Frituurvet horeca|900|0|21.2|0|0|0||
2527|Biscuit hartig Sultana Crunchers||413|8.5|1.2|2.667|2.2|6.4||
2528|Croutons||491|11.8|6.7|2.47|4|0||
2529|Chips oven-|Ovenchips Lay's e.d.|411|6.4|2.5|1.05|5.1|7.5||
2530|Maltesers||500|8.3|14.9|0.427|1.2|45.6||
2531|Vlokken chocolade- gem|Chocoladevlokken gemiddeld|452|5.5|9.2|0.12|3.9|63||
2532|Drop suikervrij||167|1|0.1|0.15|1|0||
2533|Winegum m drop||334|3.5|0.2|0.055|0|55.1||
2535|Cacaopoeder gezoet Nesquik||376|5|1.8|0.4|6.5|75||
2537|Vlaflip v vla en yoghurt||77|3.4|1|0.13|0|4.5||
2538|Pudding huishoudelijk bereid m hv melk||92|2.9|0.9|0.478|0|9.5||
2539|Vla zacht & luchtig||142|2.9|4.8|0.128|0.2|5.2||
2540|Soep noodle- bereid|Noedelsoep bereid|86|1.7|0.4|0.912|0.7|||
2541|Worst boterham- vegetarisch verrijkt m ijzer en vit B12|Boterhamworst vegetarisch|181|6.6|1.6|1.7|1.8|||
2547|Bamibal/bamischijf diepvries onbereid||165|5.8|1.2|1.167|0.5|4||
2548|Kroket vlees- diepvries onbereid||187|7.6|3.8|1.338|1.5|1.7||
2549|Loempia diepvries onbereid|Maaltijdloempia diepvries onbereid|152|6.1|1.2|1|1.3|1||
2551|Croissant ham-kaas-|Ham-kaascroissant|378|11.2|11|1.282|2.1|1.9||
2552|Kipkorn diepvries onbereid|Kipkorn diepvries onbereid|293|11.6|4.4|1.6|2|0.9||
2553|Broodje kaas- v bladerdeeg|Kaasbroodje v bladerdeeg|481|10|7.9|1.583|1.5|0||
2555|Viandel onbereid Mora||300|9.5|7.8|2.5|1.5|1||
2556|Biscuit meergranen- LU Time Out||484|7.6|9.6|1.163|4.8|27.3||
2557|Margarine 80% vet >24 g verz vetz ongezouten||724|0.2|32.3|0.018|0|0||
2558|Margarine vlb 80% vet <17 g verz vetz ongezouten||738|0|8.9|0.025|0|0||
2559|Halvarineproduct Bewust light 30% vet <10g verz vetz ongezouten||275|0.1|6|0.025|0.3|0||
2560|Appelflap m bladerdeeg z roomboter||305|4|2.8|0.748|1.7|6.6||
2561|Soep gebonden z vulling|Kerriesoep/mosterdsoep ongevuld|41|0.6|1.8|0.917|0.1|||
2562|Bak- en braadvet vlb 97% vet <17g verz vetz ongezouten||883|0.4|10.5|0.107|0|0||
2563|Bak- en braadvet vast 97% vet >17 g verz vetz ongezouten||880|0.4|31|0.04|0|0||
2565|Margarine 80% vet <24 g verz vetz ongezouten||720|0|15.4|0|0|0||
2566|Halvarine 40% vet <17g verz vetz ongezouten||360|0|9.6|0|0.1|0||
2567|Halvarineproduct Albert Heijn smeerbaar cholesterol verlagend||317|0|7.2|0|0.4|0||
2568|Vlaai kruimel- m pudding|Puddingkruimelvlaai|286|5.2|4.3|0.515|1.3|18.9||
2569|Koek ontbijt- m noten en vruchten|Ontbijtkoek m noten en vruchten|343|4.5|0.8|0.473|3.9|27.8||
2570|Vlaai pudding- m vruchten|Vruchtenvlaai met pudding|146|2.9|1.5|0.305|1.4|8.9||
2571|Cake bitterkoekjes-|Bitterkoekjescake|398|5.8|8.6|0.932|1.2|27.7||
2573|Saus knoflook- 20-<30% olie|Knoflooksaus 20-<30% olie|246|0.8|2|1.375|0|8.2||
2575|Aardappelpuree vers bereid m volle melk en margarine||87|2.2|1.1|0.052|1.2|||
2577|Cake appel- m roomboter|Appelcake m roomboter|263|3.6|8.5|0.695|1.3|15.2||
2580|Jus 5% vet gebonden bereid m juspoeder||76|0.9|0.6|1.525|0.2|0||
2581|Pannenkoek volkoren huishoudelijk bereid m vloeibare margarine||181|6.6|1.3|0.403|3.1|0||
2582|Pannenkoek volkoren huishoudelijk bereid m margarine||180|6.6|2.6|0.413|3.1|0||
2583|Koek pinda-|Pindakoek|513|10.6|8.5|0.527|3.7|22.9||
2588|Jus 25% vet ongebonden bereid z juspoeder||219|0.1|2.4|0.25|0|0||
2595|Candybar KitKat||520|7.1|17|0.21|3|45||
2605|Dressing olijfolie-azijn|Vinaigrettedressing met olijfolie|607|0.4|9.9|0.15|0.1|0||
2606|Mix voor marinade poeder onbereid|Marinademix poeder onbereid|285|8.4|0.8|23.913|5.1|24.8||
2607|Koekje m noten en chocolade||517|7.5|12.5|0.708|3.3|26||
2609|Koekje m noten||509|6.6|8.6|0.537|3.1|29.2||
2610|Wijn rose||71|0.1|0|0.01|0|2.5|8.7|alcohol
2611|Saus Joppie-|Joppiesaus|346|0.8|2.7|1.397|0|||
2612|Tapenade v olijven||326|1.8|4.3|2.525|3.3|3.5||
2613|Mix seasoning Mexicaans onbereid|Seasoningmix mexicaans onbereid|318|12|1.1|13.595|11.5|25.4||
2614|Salsa tomatendipsaus||45|0.9|0.1|1.812|1.6|0.8||
2615|Azijn||22|0.4|0|0.013|0|0||
2617|Broodje bapao vlees||252|8.9|1.7|0.91|1.9|7.3||
2619|Berenklauw rauw||154|11.3|3.7|1.742|1.5|0||
2622|Taart appel- v zandtaartdeeg m roomboter|Appeltaart m roomboter/appelgebak m roomboter|225|2.4|5.8|0.152|1.6|10.3||
2633|Koffie oplos- poeder|Oploskoffie/instantkoffie poeder|114|7.8|0.1|0.25|34.1|0||
2634|Vruchtendrank 2 of meer vruchten verrijkt m vit C|Multivruchtendrank/duodrank m vit c|48|0.2|0|0|0.2|11.2||fris
2639|Smoothie vruchten||56|0.7|0|0.048|1.3|||fris
2640|Smoothie vruchten m zuivel||51|1.3|0|0|1.2|||fris
2641|Frisdrank m suiker en zoetstof 2-<5 g KH m cafeine|Cola m suiker en zoetst 2-<5 g kh m cafeine|11|0|0|0.003|0|2.6||fris
2646|Sportdrank Aquarius||29|0|0|0.06|0|||fris
2647|Koffie automaat- m suiker en melk||28|0.2|0.6|0.02|0|4.2||fris
2648|Koffie automaat- m melk||12|0.2|0.6|0.02|0|0||vocht
2649|Thee kruiden- oplos gezoet poeder|Kruidenthee oplospoeder gezoet/Oplosthee poeder gezoet|372|0|0|0.018|0.1|92.1||
2650|Jus z vet bereid m juspoeder||28|0.9|0.1|1.522|0.2|0||
2651|Saus cocktail/party/tafel- >25% olie|Cocktailsaus >25% olie|374|1.2|3.3|1.232|0.3|9.7||
2653|Wafel rijst- gekruid|Rijstwafel gekruid|402|7.9|1.5|1.89|1.7|3||
2654|Kipfilet (vleeswaar)||125|17.5|1.5|2.33|0|1||
2655|Yoghurt 0% vet Activia m vruchten|Vruchtenyoghurt 0% vet activia|53|4.6|0.1|0.1|0.6|0||
2656|Hagelslag chocolade- mix wit en puur|Chocoladehagelslag mix wit en puur/hagelmix|449|3.2|8.7|0.083|4.3|61.3||
2657|Pasta duo- m chocolade|Duopasta chocolade-/Chocoladepasta Duo Penotti e.d.|576|1.8|9.5|0.098|1.3|57.4||
2658|Pasta duo- z chocolade|Duopasta zonder chocolade|567|0.8|11.5|0.182|0.1|62.2||
2659|Snoep schuim-/gum-||336|4.9|0.2|0|0.1|49.2||
2660|Winegum m schuimlaag||333|4.8|0|0.018|0|63.5||
2661|Wafel Luikse-|Luikse wafel|446|5.7|9.7|0.675|1.5|29.5||
2662|Wafel zachte/suiker-/flash-|Suikerwafel/flashwafel|493|7.6|11|0.743|0.9|20.4||
2665|Frisdrank m suiker en zoetstof 5-<8 g KH m cafeine|Cola m suiker en zoetst 5-<8 g kh m cafeine|27|0.3|0|0.003|0|6.5||fris
2667|Dressing sla- 20% olie m yoghurt|Sladressing 20% olie m yoghurt|258|1.2|2.2|1.478|0|5.5||
2671|Mix voor nasi/bami onbereid|Mix kruiden- voor nasi/bami onbereid|300|11|1.7|17.83|10.6|23.1||
2672|Energydrink Red Bull|Energiedrank Red Bull|44|0|0|0.1|0|11||fris
2673|Energydrink Red Bull sugarfree|Energiedrank Red Bull sugar free|0|0|0|0.1|0|0||vocht
2675|Muesli krokante m noten|Cruesli e.d. m noten/Granola m noten|454|10.2|1.6|0.09|8|12.8||
2676|Muesli krokante m chocolade|Cruesli e.d. m chocolade/Granola m chocolade|445|10.2|3.4|0.255|8.6|11.6||
2677|Muesli krokante m noten en chocolade|Cruesli e.d./granola m noten en chocolade|436|10.7|2.6|0.015|8.4|15.8||
2678|Zuivelspread naturel/kruiden||248|5.1|15.6|0.63|0.1|0||
2679|Zuivelspread naturel/kruiden light||175|8.1|9|0.917|0.3|0||
2681|Mix kruiden- Wereldgerechten onbereid|Kruidenmix wereldgerecht onbereid|312|11.8|1|14.898|8.5|20.1||
2682|Rijst meergranen- gekookt|Meergranenrijst gekookt|140|3.6|0.1|0.022|1.1|0||
2683|Ontbijtproduct Coco pops Chocos Kellogg's|Ontbijtgranen Chocos Kellogg's|380|10|1.5|0.67|6|17||
2684|Ontbijtproduct Special K chocolade Kellogg's|Ontbijtgranen Special K chocolade Kellogg's|417|8|3.1|0.655|5.7|14.7||
2685|Abrikozen gedroogd geweekt||159|2.8|0|0.037|8.1|0||
2686|Appelmoes z suiker m zoetstof blik/glas|Appelcompote light suikervrij m zoetstof|48|0.2|0|0|1|0||fruit
2687|Kruidnoten m chocolade puur|Chocoladekruidnoten/chocoladepepernoten pure|482|6.1|12.3|0.855|4.3|35.6||
2688|Kruidnoten m chocolade melk-|Chocoladekruidnoten/chocoladepepernoten melk-|490|6.4|12.6|0.922|2.3|35.2||
2691|Kauwbonbon fruitsmaak|Fruittella e.d. snoepje|395|1|6.3|0.025|0.1|56.8||
2696|Koekje bitter-|Bitterkoekje|411|7|2|0.03|2.3|50.6||
2698|Cake chocolade- z roomboter|Chocoladecake z roomboter|396|5.6|8.6|0.907|2.3|30.8||
2699|Frou frou|Wafel frou frou|534|4.3|24|0.33|0.7|37.7||
2700|Biscuit Sultana Yofruit|Biscuit fruit- met yoghurtlaagje Sultana|412|5.1|4.3|0.432|2.2|21.7||
2701|Kruidnoten m chocolade witte|Chocoladekruidnoten/chocoladepepernoten witte|491|6.1|12.1|0.975|1.1|39.2||
2703|Tarwebrood volkoren gem v fijn en grof m zaden|Volkorenbrood m zaden|274|12.5|1.2|0.853|7.9|0||
2704|Tarwebrood bruin m zaden|Bruinbrood m zaden|278|11.4|1.1|0.902|6.4|0||
2705|Ontbijtproduct All-Bran flakes Kellogg's|Ontbijtgranen All-bran flakes Kellogg's|358|11|0.4|0.66|17|14||
2706|Chips/kroepoek cassave||474|1.4|2.3|2.35|2.7|7.9||
2707|Tarwemaisbrood wit m zonnebloempitten|Maisbrood wit m zonnebloempitten|307|11.6|1.2|0.973|4.8|0||
2708|Sla rode rauw||18|1.3|0|0.062|0.9|0||groente
2710|Kool rode m appeltjes blik/glas||58|0.8|0|0.5|2.2|7.2||groente
2711|Margarineproduct Albert Heijn Balans||405|0|9.5|0|0|0||
2712|Margarineproduct vloeibaar <60% vet <17 g verz vetz ongezouten||507|0.3|5.2|0.03|0.5|0||
2713|Margarineproduct vloeibaar <60% vet <17 g verz vetz gezouten||507|0.3|4.3|1.5|0.5|0||
2714|Biscuit meergranen- Liga Evergreen crunchy||395|6.6|2.1|0.625|9.5|8||
2715|Meringue|Schuimpje eiwitschuim|382|0.5|0|0.02|0|95||
2721|Donut m glazuur||358|5.4|3.8|0.63|1|13.2||
2722|Wafel Luikse m chocolade|Luikse wafel m chocolade|457|5.8|11.1|0.59|2.3|31||
2724|IJsthee m suiker 4-<5 g KH|Frisdrank icetea 4-<5 g KH|18|0|0|0.025|0|4.5||fris
2726|Wortel bospeen rauw|Waspeen/worteltjes rauw|31|0.9|0.1|0.058|2.5|0||groente
2727|Wortel bospeen gekookt|Waspeen/worteltjes gekookt|30|0.8|0|0.048|2.7|0||groente
2728|Wortel winterpeen rauw|Winterwortel rauw|34|0.6|0.1|0.09|3.3|0||groente
2729|Wortel winterpeen gekookt|Winterwortel gekookt|34|0.6|0.1|0.08|3.1|0||groente
2730|Tomaat tros- rauw|Trostomaat/trostomaten rauw|22|0.7|0.1|0.003|1.2|0||groente
2731|Tomaat kers- rauw|Kerstomaatjes/cherrytomaten rauw|30|0.9|0.1|0.007|1.9|0||groente
2732|Tomaat vlees- rauw|Vleestomaat/vleestomaten rauw|19|0.6|0.1|0.005|1.3|0||groente
2733|Tomaat vlees- gekookt|Vleestomaat/vleestomaten gekookt|22|0.7|0.1|0.003|1.3|0||groente
2734|Tomaat rauw gem|Tomaten rauw|25|0.8|0.1|0.005|1.6|0||groente
2735|Tomaat gekookt gem|Tomaten gekookt gem|23|0.7|0.1|0.005|1.3|0||groente
2736|Sla rucola rauw|Rucolasla rauw/Raketsla rauw|22|3.6|0.1|0.083|1.9|0||groente
2737|Ui sla- rauw|Slauien/bosuien rauw|31|1.5|0.1|0.015|2.4|0||groente
2738|Ui sla- gekookt|Slauien/bosuien gekookt|26|1.2|0.1|0.068|2.3|0||groente
2739|Komkommer m schil rauw||13|0.7|0.1|0.005|0.6|0||groente
2740|Paprika gele rauw|Paprika geel rauw|25|0.7|0|0.003|2.5|0||groente
2741|Paprika gele gekookt|Paprika geel gekookt|27|0.8|0|0.003|2.2|0||groente
2742|Paprika rauw gem||25|0.8|0|0.003|1.9|0||groente
2743|Paprika gekookt gem||27|0.9|0|0.005|1.8|0||groente
2744|Aardappelen Nicola z schil gekookt||80|1.7|0.1|0.013|1.7|||
2745|Aardappelen Eigenheimer z schil gekookt||75|1.8|0|0.007|1.8|||
2746|Aardappelen Red Baron z schil gekookt||91|1.8|0.1|0.015|1.3|||
2747|Aardappelen kruimig z schil gekookt gem||81|2|0|0.007|1.8|||
2748|Peer m schil|Peren m schil|55|0.2|0.1|0.003|2.2|0||fruit
2749|Druiven blauwe m schil|Druif blauw m schil|75|0.6|0|0.013|2.1|0||fruit
2750|Druiven witte m schil|Druif witte m schil|76|0.5|0.1|0.003|1.4|0||fruit
2751|Appel Elstar m schil||55|0.3|0|0.003|1.9|0||fruit
2752|Appel Elstar z schil||55|0.2|0|0.003|1.5|0||fruit
2753|Appel Jonagold m schil||55|0.2|0|0.003|2|0||fruit
2754|Appel Jonagold z schil||52|0.2|0|0|1.7|0||fruit
2755|Sap sinaasappel- vers geperst|Sinaasappelsap/jus d'orange vers geperst|44|0.6|0|0|0.3|8.9||fris
2756|Kaas Goudse 48+ jong||364|22.8|19.3|1.395|0|0||
2757|Kaas Goudse 48+ jong belegen||370|22.7|19.5|1.615|0|0||
2758|Kaas Goudse 48+ belegen||377|22.5|20|1.795|0|0||
2759|Kaas Goudse 48+ oud||414|24.6|22|2.085|0|0||
2760|Melk chocolade- automaat|Chocolademelk uit automaat|66|3|0.6|0.122|1.2|4.8||fris
2761|Koek gevulde m roomboter|Pencee/kano/rondo/gevuld heertje m roomboter|415|7.1|7.5|0.395|1.9|31.7||
2762|Koek gevulde z roomboter|Pencee/kano/rondo/gevuld heertje z roomboter|406|5.2|5.8|0.345|2.1|30.3||
2763|Speculaas m roomboter||484|5.5|12.7|1.15|3|29||
2764|Speculaas z roomboter||467|5|9.5|0.848|3|27.3||
2765|Pangasius bereid in magnetron z toev||89|18.6|0.3|0.603|0|0||
2766|Worst rook- varkens gekookt|Varkensrookworst gekookt|340|14.3|10.9|2.16|0.7|0.3||
2767|Worst rook- varkens ambachtelijke slagerij gekookt|Varkensrookworst ambachtelijke slagerij gekookt|311|15.2|9.5|1.693|1.2|0.2||
2768|Worst ossen-|Ossenworst|166|18.6|4.1|3.087|1.2|0.4||
2769|Ei kippen- scharrel rauw|Scharrelei/scharrelkippeneieren rauw|132|12.3|3|0.385|0|0||
2770|Ei kippen- scharrel gekookt|Scharrelei/scharrelkippeneieren gekookt|125|12.2|2.8|0.375|0|0||
2771|Ei kippen- biologisch rauw|Biologische kippeneieren rauw|135|12.3|3|0.357|0|0||
2772|Ei kippen- biologisch gekookt|Biologische kippeneieren gekookt|136|12.7|3.1|0.36|0|0||
2773|Ei kippen- mais rauw|Maisei/maiskippeneieren rauw|129|12.2|3.2|0.388|0|0||
2774|Ei kippen- mais gekookt|Maisei/maiskippeneieren gekookt|148|13|3.5|0.36|0|0||
2775|Biscuit tarwe-/digestive- m chocolade|Tarwebiscuit m chocolade|488|6.5|7.4|0.975|3.3|25.8||
2776|Vlaai appelkruimel-|Appelkruimelvlaai|304|3.9|5.6|0.6|1.9|10.6||
2777|Vlaai wener bodem m bakkersroom||295|4.1|9.1|0.415|1.6|8.9||
2778|Vlaai zachte bodem m bakkersroom||253|3.5|7.3|0.405|1.4|8.9||
2779|Pasta witte z ei gekookt|Macaroni/spaghetti/noedels/mie/vermicelli witte z ei gekookt|146|5.2|0.1|0.007|1.4|0||
2780|Pasta witte m ei gekookt|Macaroni/spaghetti/noedels/mie witte m ei gekookt|124|4.7|0.2|0.013|2.2|0||
2781|Pasta witte vers gekookt|Macaroni/spaghetti/noedels/mie witte vers gekookt|129|4.9|0.2|0.007|1.3|0||
2782|Tarwebrood volkoren grof|Volkorenbrood grofvolkoren|236|11.3|0.5|0.96|6.8|0||
2783|Meergranenbrood wit m zaden||267|12.5|0.8|1.03|5.4|||
2784|Meergranenbrood bruin m zaden||255|12.2|0.7|0.988|7.1|||
2785|Tarwemaisbrood wit|Maisbrood wit|261|10.8|0.5|1.083|4.5|0||
2786|Tarwebrood gem v bruin en volkoren m pompoenpitten|Bruinbrood en volkorenbrood gem m pompoenbloempitten|254|13.9|1|0.873|7.8|0||
2787|Tarwebrood gem v bruin en volkoren m zonnebloempitten|Bruinbrood en volkorenbrood gem m zonnebloempitten|272|12.5|1|0.888|8.7|0||
2788|Tarwedesembrood volkoren|Zuurdesembrood volkoren|235|9.3|0.4|0.945|6|0||
2789|Tarwe ciabatta wit ongevuld|Witbrood ciabatta ongevuld|255|9.1|0.3|1.02|3.3|0||
2790|Tarwebrood wit pita|Pitabroodje wit/shoarmabroodje wit|245|8.6|0.2|1.035|2.1|0||
2791|Stol m spijs z noten|Kerststol/paasstol/pinksterstol z noten|276|7.7|1|0.885|3.9|7.1||
2792|Stol m spijs m noten|Kerststol/paasstol/pinksterstol m noten|288|7.8|1.3|0.81|4.8|7.1||
2793|Tarwestokbrood wit|Stokbrood wit|270|9.7|0.3|1.093|2.8|0||
2794|Tarwestokbrood bruin|Stokbrood bruin|258|9.8|0.3|1.015|3.8|0||
2795|Tarwebroodje wit hard|Pistolet wit/Triangelbroodje wit|279|9.9|0.3|1.028|2.9|0||
2796|Tarwebroodje bruin hard|Pistolet bruin/Triangelbroodje bruin|278|11|0.3|0.975|4.9|0||
2797|Tarwebroodje bruin zacht|Tarwebolletje bruin/bruin bolletje|258|11|0.7|0.938|5.3|0||
2798|Tarwebroodje volkoren zacht|Volkorenbolletje/volkorenbroodje zacht|247|11.3|0.7|0.897|7.3|0||
2799|Meergranenbroodje bruin hard|Pistolet bruin meergranen/Triangelbroodje bruin meergranen|294|12.9|0.9|0.953|6.8|0||
2800|Meergranenbroodje bruin zacht|Meergranenbolletje bruin zacht|283|13.4|1.1|0.953|6.4|0||
2801|Croissant roomboter-||414|9.5|13.1|1.058|2.7|3.3||
2802|Croissant z roomboter||392|9.8|9.2|1.278|2.2|1.2||
2803|Tarwekrentenbol wit|Krentenbol wit/rozijnenbol wit|268|8.4|0.8|0.833|4.1|0||
2804|Tarwemueslibol bruin/volkoren|Tarwebol bruin/volkoren m noten en fruit/Mueslibol bruin/volkoren|290|10.7|1.3|0.843|5.8|0||
2805|Maanzaad||455|19.2|4.4|0.035|24|||
2806|Pompoenpitten||574|30.3|11.1|0.025|8.5|0||
2807|Spijs gem|Amandelspijs/banketspijs/imitatiespijs|434|9.9|1.9|0.08|8.6|41.8||
2809|Muesli m fruit/naturel|Fruitmuesli/vruchtenmuesli/muesli naturel|341|10.7|2.9|0.005|12|0||
2810|Wafel stroop- z roomboter|Stroopwafel z roomboter|483|3.6|9.5|0.665|1.9|37.9||
2811|Tarwebrood volkoren fijn|Volkorenbrood fijnvolkoren|233|10.9|0.4|0.955|6.6|0||
2812|Tarwekrenten/rozijnenbrood wit gem m spijs|Krentenbrood en rozijnenbrood wit gem m spijs|303|8.2|1.1|0.728|4.6|7.8||
2813|Tarwekrenten/rozijnenbrood wit gem|Krentenbrood en rozijnenbrood wit gem|272|7.8|0.9|0.875|3.6|0||
2814|Tarwerozijnenbrood wit m spijs|Rozijnenbrood wit m spijs|303|8.1|1.1|0.72|4.8|7.8||
2815|Tarwebrood bruin tijger-|Tijgerbrood bruin/Tarwebrood bruin m gerstemoutmeel|243|9.9|0.4|1.032|4.9|0||
2816|Tarwebrood wit tijger-|Tijgerbrood wit/Tarwebrood wit m gerstemoutmeel|252|9|0.3|1.022|2.7|0||
2817|Stol m spijs gem m en z noten|Kerststol/paasstol/pinksterstol gem m en z noten|282|7.7|1.1|0.848|4.4|7.1||
2818|Croissant gem||403|9.6|11.1|1.167|2.5|2.3||
2819|Zout z toegevoegd jodium|Nezo zout|0|0|0|97.5|0|0||
2820|Wafel stroop- m roomboter|Stroopwafel m roomboter|462|3.9|10.7|0.613|1.3|35.5||
2821|Tarwebrood bruin m pompoenpitten|Bruinbrood m pompoenpitten|278|12.3|1.6|0.897|5.4|0||
2822|Yoghurt vruchten-/vanille- magere m zoetstof|Vruchtenyoghurt/vanilleyoghurt mager m zoetstof|35|3.4|0|0.133|0.1|0||
2823|Yoghurt stracciatella- volle|Stracciatellayoghurt vol|128|3.3|3.2|0.15|0.3|12.8||
2826|Kipschnitzel sate gepaneerd rauw||206|14.8|1.4|0.508|2.4|2.8||
2827|Varkensschnitzel sate gepaneerd rauw||231|13.3|2.6|0.645|2.5|||
2828|Likeur m room 15-25 vol% alc|Baileys e.d.|294|2.7|7.6|0.182|0|17.3|12.3|alcohol
2829|Chocoladereep gevuld Kinder|Kinder bueno chocolade melk-|567|8.9|19|0.302|1.3|37.6||
2830|Croissant kaas-|Kaascroissant|401|10.6|11.8|1.205|2.3|2.1||
2831|Siroop vruchtenlimonade- m suiker en zoetstof 10-15 g KH|Limonadesiroop/ranja m suiker en zoetst 10-15g KH|47|0|0|0.12|0|11.7||fris
2832|Cake chocolade- m roomboter|Chocoladecake m roomboter|400|5.8|12.8|1.018|2.3|30.9||
2834|Aardappelbolletjes/-wafeltjes ed diepvries onbereid|Aardappelwafeltjes/lachebekjes e.d. diepvries onb|175|2.6|0.7|0.868|2.8|0.8||
2835|IJskoffie||72|2.7|1.3|0.118|0|7||fris
2836|Worst grill- m kaas|Grillworst met kaas|331|14.3|10.7|2.75|0|0.5||
2837|Bier m vruchtensmaak|Kriek/kersenbier/citroenbier/rosebier|52|0.3|0|0.007|0.5|2.4|3.6|alcohol
2840|Kool rode m appeltjes huishoudelijk bereid||52|0.9|0.7|0.015|2.4|2.6||groente
2843|Ananas op eigen sap blik/glas|Ananas op sap blik/glas|59|0.4|0|0.01|0.8|0||fruit
2844|Noten macadamia- ongezouten|Macademianoten ongezouten|753|7.8|11.9|0.01|8|0||
2846|Vruchtendrank m zuivel Taksi m zoetstof|Limonade vruchten-/frisdrank Taksi m zoetstof|10|0.1|0|0.04|0.1|2.3||vocht
2851|Sap vruchten- mild multifruit m vit C|Vruchtensap mild multifruit m vit c|49|0.4|0|0.003|0.2|11.6||fris
2858|Drink soja- light verrijkt m calcium en vitamines Alpro|Sojadrink light verrijktm calcium en vitamines Alpro|29|2.1|0.2|0.11|1.1|1.7||vocht
2859|Pannenkoek kaas- huishoudelijk bereid||239|11.3|6|0.772|1.3|||
2862|Pannenkoek appel-rozijnen- huishoudelijk bereid||200|7.3|2.2|0.47|1.7|||
2863|Taart appel-noten|Appeltaart/appelgebak m noten|346|5.5|7.6|0.295|2.1|17.1||
2864|Koek stroop- m chocolade|Stroopkoek met chocolade|497|4|14.8|0.5|1.4|38.1||
2868|Pannenkoek huishoudelijk bereid m vloeibare margarine||176|5.7|1.2|0.398|1.6|0||
2869|Beignet appel-|Appelbeignet|265|2.5|2.4|0.233|1.3|1.6||
2870|Candybar Lion||493|5.5|14.2|0.325|1.3|49.5||
2873|Dessertsaus karamel-|Karamelsaus|302|2.7|2.5|0.092|0|56.7||
2875|Fruitsnack Knijpfruit/Slurpfruit||63|0.4|0|0.043|1.6|0||fruit
2876|Brioche|Briochebrood|338|8.5|3.7|1.025|2.5|22.1||
2877|Ontbijtproduct Weetabix original|Ontbijtgranen weetabix original|362|12|0.3|0.28|10|4.2||
2880|Koffie wiener melange oplos poeder|Oploskoffie/instantkoffie wiener melange poeder|427|9.4|11.8|0.75|1.8|23||
2881|Koffie wiener melange oplos bereid|Oploskoffie/instantkoffie wiener melange bereid|46|1|1.3|0.085|0.2|2.5||vocht
2883|Runderrookvlees licht gezouten||116|22.8|1|3.008|0|||
2884|Suiker riet-|Rietsuiker|400|0.5|0|0.013|0|99.5||
2885|Cranberrycompote gezoet|Veenbessencompote gezoet|172|0.4|0|0.033|1.2|35||fruit
2886|Noten cashew- gezouten|Cashewnoten gezouten|615|21.2|8.4|0.68|3.8|0||
2887|Noten amandelen z vliesje gezouten||631|21.7|3.7|1.088|7|0||
2888|Plantaardig alternatief voor yoghurt obv soja m suiker verrijkt m calcium en vitamines|Yoghurtvariatie obv soja naturel m suiker|47|3.7|0.3|0.133|0.6|2.6||
2890|Cranberry gedroogd gezoet|Veenbessen/cranberries gedroogd gezoet|335|0.5|0.1|0.013|5|41||
2891|Koek jode-|Jodekoek|505|4.5|10.7|0.87|1.2|30.6||
2892|Wafel penny-|Pennywafel|562|5.8|25.5|0.45|2|26||
2893|Cake Indische||313|4.3|2.6|0.5|0.7|32.2||
2894|Biscuit digestive-||492|6.7|10.1|1.093|3.6|17||
2895|Halvarineproduct AH omega-3||345|0|9.6|0|0|0||
2897|Limonade vruchten- Ocean Spray Cranberry classic|Frisdrank Ocean Spray Cranberry classic|37|0|0|0|0|9.3||fris
2898|Paardenrookvlees||103|21.7|0.4|4.275|0|0.9||
2899|Balkenbrij||165|6.4|3.2|1.818|1.1|0.1||
2900|Mais blik/glas|Suikermais blik/glas|91|2.9|0.2|0.333|3.2|0||groente
2901|Runderbraadworst gebakken|Rundersaucijs bereid|228|23.8|5.3|1.698|0.1|||
2902|Runderborstlappen bereid||217|36.8|2.7|0.135|0|||
2903|Vink runder- gebakken|Rundervink bereid|223|22.4|5.6|1.723|0|||
2904|Runder T-bone steak bereid||254|33.6|5.2|0.215|0|||
2905|Runder ribeye steak bereid||214|29.6|4.5|0.158|0|||
2906|Shoarmavlees varkens- bereid||239|28.2|2.6|1.427|0.1|||
2907|Spek rook- mager bereid|Spekblokjes/spekreepjes mager gerookt bereid|379|23.1|11.8|4.19|0|0||
2908|Spareribs varkens- bereid||249|29.5|5|0.285|0.1|||
2909|Varkenspoulet bereid||280|37.4|2.6|0.263|0.1|||
2910|Kalfsvleesreepjes gebakken||185|27.1|1|0.175|0.2|||
2911|Kalfssukadelappen bereid||158|27|1.8|0.145|0.1|||
2912|Kalfsbraadworst gebakken|Kalfssaucijs bereid|237|22.9|5.8|1.723|0|||
2913|Kalfsriblappen bereid||197|27|3.3|0.168|0|||
2914|Kalfslappen mager bereid||142|28.4|0.7|0.177|0.1|||
2915|Kalfsoester bereid||143|28.8|0.7|0.152|0.1|||
2916|Cracker VitaLU verrijkt m calcium|Vitalu cracker volkoren/meerzaden|419|12|2.3|0.625|9|15.5||
2921|Yoghurtdrank 7-9g KH|Drinkyoghurt fristi|39|1.8|0|0.103|0|3.6||
2922|Aardappelen vastkokend z schil gekookt gem||86|1.8|0.1|0.015|1.5|||
2923|Chips naturel||541|6.4|8.9|1.127|4.1|0||
2924|Chips paprika ea smaken||536|6.3|8|1.465|4|2.1||
2925|Kaas Mascarpone||455|7.6|30.7|0.215|0|0||
2926|Chips light paprika ea smaken||481|7.2|5.2|1.405|4.6|2.1||
2927|Fritessticks naturel||515|6.5|4.6|1.367|3|0||
2928|Fritessticks paprika||529|6.5|5|1.693|3.5|2||
2929|Chips Lays Sensations diverse smaken||511|6.8|6.7|2.158|3.9|2.1||
2930|Pasta chocolade- wit|Chocoladepasta wit|592|4.6|10.4|0.135|0.6|53||
2932|Soep 1-kops bereid|Soep Cup-a-Soup e.d. bereid|40|1|0.9|0.845|0.2|||
2933|Koek eier- volkoren/meergranen|Eierkoek volkoren/meergranen|305|8|1|0.383|3.8|33.4||
2934|Halvarineproduct Becel pro-activ calorie light||216|0.3|4.8|0.02|0.2|0||
2935|Yoghurt volle Activia naturel||68|3.9|2.3|0.1|0|0||
2936|Yoghurtdrank Activia|Drinkyoghurt Activia Start|64|3|0.6|0.11|0.5|6.3||
2937|Toast Melba naturel|Cracker Melba toast naturel|398|12.7|0.5|1.63|4.1|0||
2938|Toast Melba overige soorten|Cracker melba toast sesam/volkoren/meergranen|403|15.4|1.4|1.75|8.2|0||
2939|Plantaardig alternatief voor roomijs/yoghurtijs obv kokos|Kokosijs plantaardig|195|1.4|9.8|0.03|0.7|17.6||
2942|Pizza m kaas en groenten diepvries onbereid||232|9.3|3.6|0.938|1.9|||
2943|Pizza m vlees diepvries onbereid||228|9.2|3.2|1.508|2|||
2944|Pizza m vis diepvries onbereid||225|9.6|2.6|0.983|1.9|||
2945|Pizza salami diepvries onbereid||259|9.9|3.8|1.222|2|||
2946|Pizza hawaii diepvries onbereid|Pizza m ham en ananas diepvries onbereid|221|8.5|2.6|0.993|1.8|||
2947|Rolmops||182|16|3.5|1.95|0.5|||
2948|Salade ei- maaltijd|Maaltijdsalade Russisch ei m aardappel|193|4.3|1.8|1.315|1.4|||
2949|Salade zalm- maaltijd|Zalmsalade maaltijd-/maaltijdsalade zalm-|199|3.1|1.1|1.177|2.1|||
2950|Salade vlees- maaltijd|Vleessalade maaltijd-/maaltijdsalade vlees-|168|3.8|1.5|1.1|2.3|||
2952|Kruidnoten m chocolade gem|Chocoladekruidnoten/chocoladepepernoten gem|488|6.2|12.3|0.917|2.6|36.7||
2953|Zout zee-|Zeezout|0|0|0|84.5|0|0||
2954|Appeltjes gedroogd geweekt||85|0.6|0|0.01|2.8|||
2955|Peren gedroogd geweekt|Peer gedroogd geweekt|83|0.6|0|0.01|2.8|0||
2956|Pruimen gedroogd geweekt|Pruim gedroogd gekweekt|57|0.5|0|0.005|1.5|0||
2957|Tuttifrutti gedroogd geweekt||96|1|0|0.013|3.4|0||
2995|Kaas smeer- 45+|Smeerkaas 45+|231|14.3|10.6|1.812|0|0||
2996|Worst Chorizo||358|20.7|11|3.843|0|3||
2997|Worst grill-|Grillworst|310|13.2|9.9|2.595|0|0.7||
3001|Kalkoenfilet (vleeswaar)||113|19.8|0.7|2.43|0|3.2||
3002|Spek katen-|Katenspek|309|14|10.4|1.76|0|1.2||
3003|Worst knak- runder blik/glas|Knakworst/Frankfurter/cocktailworstje runder|180|13|4.4|2.125|0.3|0.3||
3007|Tarwebrood bruin koolhydraatverlaagd|Koolhydraatarm brood bruin|241|17.2|1.2|1.11|3.8|0||
3009|Shandy||42|0|0|0.003|0|9.7|0.5|alcohol
3016|Kalfsschnitzel ongepaneerd rauw||104|22.4|0.6|0.15|0|||
3017|Gehakt kalfs- rauw|Kalfsgehakt rauw|214|19|5.9|0.225|0.3|0||
3018|Kalfsoester rauw||108|22.9|0.6|0.133|0|0||
3019|Kalfslappen mager rauw||104|21.8|0.6|0.152|0|0||
3020|Kalfsriblappen rauw||167|20.6|3.8|0.143|0|0||
3021|Kalfsbraadworst rauw|Kalfssaucijs rauw|217|17.2|6.2|1.52|0.5|||
3022|Kalfssukadelappen rauw||117|17.7|2.1|0.158|0|0||
3023|Kalfsvleesreepjes rauw||98|22|0.4|0.135|0|0||
3024|Varkenspoulet rauw||123|21.5|1.6|0.143|0|0||
3025|Spek rook- mager rauw|Spekblokjes/spekreepjes mager gerookt rauw|325|15.3|11.3|3.258|0|0||
3026|Speklap bereid in eigen vet||435|29.1|13.5|0.255|0|0||
3027|Shoarmavlees varkens- rauw||146|19.9|2.2|1|0.6|0.5||
3028|Runderborstlappen rauw||152|22.3|2.8|0.135|0|0||
3029|Gehakt kalfs- rul gebakken|Kalfsgehakt rul gebakken|286|27.1|5|0.333|0.1|0||
3030|Runderbraadworst rauw|Rundersaucijs rauw|207|18.1|5.7|1.508|0|0.4||
3031|Spareribs varkens- rauw||200|20.4|4.9|0.223|0.4|0.1||
3032|Runder ribeye steak rauw||170|21.2|4.5|0.125|0|0||
3033|Runder T-bone steak rauw||189|22|4.8|0.158|0|0||
3034|Gehakt mager runder- rauw|Rundergehakt mager rauw|182|20|4.8|0.372|0.5|0||
3035|Gehakt mager runder- rul gebakken|Rungergehakt mager rul gebakken|293|29.6|5.6|0.517|0.5|0||
3036|Jus 75% vet gebonden bereid m juspoeder||625|1.2|6.5|2.138|0.2|0||
3037|Jus 75% vet ongebonden bereid m juspoeder||632|1.2|6.5|2.195|0.2|||
3038|Jus 5% vet ongebonden bereid m juspoeder||69|0.9|0.6|1.568|0.2|||
3039|Kalfsschnitzel ongepaneerd bereid||144|29.4|0.6|0.177|0.1|0||
3040|Schnitzel vegetarisch obv melk gevuld m kaas onbereid verrijkt m ijzer|Schnitzel Valess m kaas|218|14.8|1|1.4|3|0||
3041|Schnitzel vegetarisch obv melk gevuld diverse smaken onbereid verrijkt m ijzer|Schnitzel Valess gevuld|206|11.4|0.8|1.3|3.8|2.7||
3042|Pizza Turkse z toevoegingen||204|7.6|1.2|1.695|2.8|||
3043|Yoghurt Turkse 4% vet||69|3.9|2.5|0.128|0|0||
3044|Kaas Turkse 60+ obv koemelk blik||287|12.7|16.1|2.01|0|0||
3045|Kaas schapen-/geiten- Turkse 50+ blik|Turkse schapenkaas/geitenkaas 50+ blik|297|15.5|16.9|2.198|0|0||
3046|Tarwebrood bruin Turks|Turks bruinbrood|248|10.6|0.5|1.193|7|0||
3047|Yoghurt Turkse 10% vet||119|3.5|6|0.107|0|0||
3048|Paprika oranje rauw||28|0.8|0.1|0|1.7|0||groente
3049|Bonen witte blik/glas|Witte bonen blik/glas|105|6.9|0.1|0.3|7.1|0||peul
3050|Pap havermout- bereid m halfvolle melk ongezoet|Havermoutpap bereid m hv melk ongezoet|79|4.4|0.9|0.095|1.2|0||
3051|Olie lijnzaad-|Lijnzaadolie|900|0|10.1|0|0|0||
3052|Boterproduct melange ongezouten||676|0.7|37.3|0.018|0|0||
3056|Tarwebrood bruin natriumarm|Bruinbrood natriumarm|239|9.9|0.4|0.007|4.9|0||
3058|Zemelen haver-|Haverzemelen|375|16.2|1.3|0.003|17.5|0||
3060|Appelflap m bladerdeeg m roomboter||311|2.6|9|0.492|1.9|6.6||
3063|Siroop ahorn-|Maple syrup|269|0|0|0.022|0|60.7||
3064|Stroop appel- verrijkt m ijzer|Appelstroop verrijkt met ijzer|287|1.6|0|0.07|5.2|55.8||
3066|Room spuitbus minder vet m suiker||222|2.6|12.1|0.11|0.1|8.2||
3067|Snoepje room- hard|Karamelsnoepje hard|414|0.5|5.4|0.875|0.1|83||
3069|Groente soep- gekookt|Soepgroente gekookt|31|1.1|0|0.052|2.8|0||groente
3070|Tonijn bereid z vet||122|29.2|0.2|0.135|0|0||
3071|Tilapia bereid z vet||128|26.2|0.8|0.14|0|0||
3072|Gefrituurde peulvruchtensnack Bara Surinaams||284|7.3|1.2|0.777|4.5|0||
3073|Bonen mung- gekookt|Urdi gekookt/Katjang idjoe gekookt|102|7.6|0.1|0.005|7.6|||peul
3074|Yoghurt volle Activia m vruchten/vanille|Vruchtenyoghurt/vanilleyoghurt vol Activia|94|3.8|2|0.135|0.6|9.5||
3075|Kaassouffle bereid m vlb frituurvet|Kaassouffle snackbar/Kaassouffle gefrituurd|359|7.3|8.7|1.535|1|||
3076|Bladerdeeg m roomboter, bereid||511|5.1|18.9|1.032|2.3|0||
3080|Knackebrod glutenvrij Fette Croccanti Schar|Cracker knackebrod glutenvrij fettecroccanti Schar|368|7.4|0.5|1.75|2.3|3.5||
3084|Vleeswaren 10-20 g vet excl leverprod gem||200|15.3|4.9|2.305|0.1|||
3085|Amsoi gekookt|Mosterdblad gekookt|21|2|0|0.04|2|||groente
3086|Paksoi gekookt||17|1.6|0|0.085|1|0||groente
3127|Pastinaak rauw||71|1.8|0.2|0.025|4.7|0||groente
3128|Pastinaak gekookt||68|1.6|0.2|0.01|2.6|0||groente
3134|Sopropo gekookt|Bitterkomkommer gekookt|18|0.8|0.1|0.015|2|0||groente
3135|Okra gekookt|Oker gekookt|22|1.9|0|0.015|2.5|0||groente
3137|Bakkeljauw (gedroogde gezouten kabeljauw) geweekt gekookt|Gedroogd gezouten kabeljauw/klipvis geweekt gekookt|138|32.5|0.2|1|0|0||
3138|Saus ketjap-|Ketjapsaus|253|1.6|0|2.8|1|60||
3139|Gehakt kippen- rauw|Kippengehakt rauw|147|21.5|2|0.2|0|||
3152|Margarineproduct 60% vet >17g verz vetz gezouten||532|0.2|16.8|0.323|0|0||
3153|Quinoa rauw|Quinoa onbereid|354|14.1|0.7|0.013|7|0||
3154|Quinoa gekookt||114|4.4|0.2|0.018|2.8|0||
3155|Kaas 30+ jong||280|30.1|11.5|1.693|0|0||
3163|Kaas 30+ jong belegen||278|29.3|11.6|1.413|0|0||
3164|Kaas 30+ belegen||306|31.9|12.9|1.74|0|0||
3165|Kaas 30+ oud||307|31.7|13|2.025|0|0||
3166|Kaasproduct m plantaardige vetten Kees jong belegen||387|29|8.6|1.5|0|0||
3167|Kaasproduct m plantaardige vetten Kees oud||403|31|9.6|1.6|0|||
3174|Spread sandwich- overige smaken|Sandwichspread overige smaken|186|1.6|0.9|1.927|0.9|13.5||
3175|Salade coleslaw||191|1.4|2.5|0.693|1.9|4.6||
3176|Plantaardig alternatief voor room obv soja Alpro Cuisine Light|Sojaroomalternatief soja keuken light|61|2|0.9|0.14|0.4|||
3180|Drink soja- z suiker verrijkt m calcium en vitamines|Sojadrink ongezoet verrijkt m calcium en vitamines|34|3.4|0.3|0.088|0.6|0||vocht
3184|Bonen kidney- rode blik/glas|Rode kidneybonen blik/glas|116|8.2|0.1|0.273|8.5|0||peul
3185|Erwten kikker- blik/glas|Kikkererwten blik/glas|140|7.9|0.3|0.275|7.2|0||peul
3190|Tarwebrood volkoren verrijkt m vit D en vezel Vollerkoren|Volkorenbrood verrijkt m vit D en vezel Vollerkoren|231|10.6|0.6|1.05|9.4|0||
3191|Pasta verrijkt m vezel rauw|Macaroni/spaghetti vezelrijk onbereid|336|11|0.2|0.025|11|0||
3192|Bouillon 1-kops bereid|Bouillon Cup-a-Soup e.d. bereid|6|0.3|0|0.855|0.1|0.2||
3194|Meergranenbrood bruin m zaden verrijkt m ijzer en vitamines Vikorn Vitaminebrood||265|11.4|0.9|1.06|5|0||
3195|Meergranenbrood bruin m zaden verrijkt m ijzer en vitamines Vikorn Volvezel||268|11.1|0.9|1.078|6.8|0||
3198|Mispel||50|0.5|0|0.015|1.7|||fruit
3199|Ansjovis rauw||125|20.4|1|0.26|0|0||
3200|Tarwe gebroken bulgur gekookt||80|3.1|0|0.013|4.5|0||
3201|Yoghurtdrank Ayran Turks|Drinkyoghurt Ayran Turks|33|2.3|1.1|0.352|0|0||
3202|Manti gevulde pasta gekookt Turks||145|7.4|0.8|0.025|1.3|||
3203|Rundvlees gezouten gedroogd gekruid Pastirma Turks||155|30|1.2|4.5|0|2||
3204|Gehakt runder- ambachtelijke slagerij rauw|Rundergehakt van de ambachtelijke slager rauw|180|20|4.7|0.372|0.5|||
3206|Mihoen gekookt|Rijstnoedels gekookt|103|1.8|0.1|0.048|1|0||
3207|Hummus naturel|Hoemoes naturel/kikkererwtenspread|320|7.7|4.2|1.19|5.4|0||
3208|Zeekraal rauw||14|0.7|0.1|2.55|2.5|0||groente
3209|Tarwebrood volkoren fijn m zaden|Volkorenbrood fijnvolkoren m zaden|273|12.3|1.2|0.85|7.8|0||
3210|Tarwebrood volkoren fijn m zonnebloempitten|Volkorenbrood fijnvolkoren m zonnebloempitten|283|11.8|1.1|0.86|6.7|0||
3211|Tarwebrood volkoren grof m zaden|Volkorenbrood grofvolkoren m zaden|276|12.6|1.2|0.855|8|0||
3212|Tarwebrood volkoren grof m zonnebloempitten|Volkorenbrood grofvolkoren m zonnebloempitten|285|12.1|1.1|0.865|6.8|0||
3213|Tarwebrood volkoren grof m pompoenpitten|Volkorenbrood grofvolkoren m pompoenpitten|276|13.6|1.7|0.848|7|0||
3214|Bier wit|Witbier|47|0.5|0|0.007|0.3|0|4.2|alcohol
3215|Wodka||234|0|0|0.003|0|0|33.4|alcohol
3216|Erwten split- groene gekookt|Spliterwten groene gekookt|122|7.9|0.5|0.005|6.6|0||peul
3218|Vruchtendrank appelnectar||37|0|0|0.02|0|8.9||fris
3219|Kiwi gele||66|1|0.1|0.007|1.4|0||fruit
3220|Asperge groene rauw||28|3|0|0.005|2.1|0||groente
3221|Olijven zwart in water blik/glas|Zwarte olijven|162|0.9|2.1|2.26|12.5|0||fruit
3222|Pesto rode||368|5|5.4|2.325|2.4|0||
3223|Worst grill- kip|Grillworst kip-|209|13.8|4.3|2.413|0.3|1.1||
3224|Groente roerbakmix Hollandse gekookt|Hollandse roerbakgroente gekookt|26|1.6|0.1|0.025|2.3|0||groente
3225|Groente roerbakmix Italiaanse gekookt|Italiaanse roerbakgroente gekookt|27|1.1|0.1|0.015|2.1|0||groente
3226|Groente roerbakmix oosterse gekookt|Oosterse roerbakgroente gekookt|22|1|0|0.02|2.3|0||groente
3227|Zeewier nori gedroogd||254|31.5|0.4|4.95|36.3|0||
3228|Noodles instant bereid|Instantnoedels bereid|227|3.4|2.2|2|1.4|0.4||
3229|Salade kip-sate- lunch/borrel|Kipsate salade lunch/borrel|262|9.6|3.2|1.095|1|13.3||
3230|Salade zalm- lunch/borrel|Zalmsalade lunch/borrel|338|9.3|6.3|1.45|0.4|3.2||
3231|Salade tonijn- lunch/borrel|Tonijnsalade lunch/borrel|288|11.4|2|1.345|0.3|4.3||
3232|Salade krab- lunch/borrel|Krabsalade lunch/borrel|282|5.2|1.9|1.512|0.1|5||
3233|Salade garnalen- lunch/borrel|Garnalensalade lunch/borrel|299|6.7|3.2|2|0.3|4.2||
3235|Popcorn zoute gepoft z olie||377|12.7|0.5|2.337|4.9|0||
3236|Tarwestokbrood wit m kruidenboter kant-en-klaar|Stokbrood wit met kruidenboter|303|7.8|7.6|1.4|2.3|0.1||
3237|Oliebol ongevuld||245|6.5|1.5|0.888|1.9|0||
3238|Brownie ongevuld|Brownie zonder noten|421|4.4|9.3|0.385|1.7|45.5||
3239|Taai-taai||353|5.3|0.2|0.33|2.1|37.6||
3240|Melk halfvolle lactosevrij|Melk lactosevrij halfvol|44|3.4|1|0.113|0|0||vocht
3241|Boter kruiden-|Kruidenboter|623|1.2|44.7|0.883|0.5|0.5||
3242|Stroop schenk-|Schenkstroop|288|0|0|0|0|72||
3243|Olie kokos-|Kokosolie/Kokosvet|892|0|83.7|0|0|0||
3244|Fudge/karamel zachte||435|1.9|3.1|0.515|0.3|63.8||
3245|Muisjes gestampte/roze&witte/blauwe&witte||402|2|0.1|0.018|2.2|79||
3246|Vlokken chocolade- mix wit en puur|Chocoladevlokken mix wit en puur|450|3.2|9|0.085|3.5|65.7||
3247|Siroop vruchtenlimonade- m suiker en zoetstof 20-25 g KH|Limonadesiroop/ranja m suiker en zoetst 20-25 g KH|94|0.1|0|0.007|0|23.2||fris
3248|Siroop vruchtenlimonade- m 45-50 mg vit C|Limonadesiroop/ranja m 45-50 mg vit C|238|0|0|0.007|0|59.3||fris
3249|Mentos||387|0|1.7|0.1|0|69||
3250|Pasta glutenvrij gekookt|Macaroni/spaghetti glutenvrij gekookt Schar|143|3.6|0.1|0.052|0.9|0||
3251|Pasta verrijkt m vezel gekookt|Macaroni/spaghetti vezelrijk gekookt|134|4.4|0.1|0.013|4.4|0||
3252|Surimi|Imitatiekrab|122|6.8|0.2|1.775|0.3|3.7||
3253|Chips tortilla overige smaken|Maischips/mais-chips/tortillachips|487|6.6|2.6|1.718|4.6|2.1||
3254|Groente roerbakmix champignon gekookt|Champignon roerbakgroente gekookt|25|1.9|0.1|0.015|1.9|0||groente
3256|Sardines gegrild||171|25.3|2.4|0.35|0|0||
3257|Vis vet >5 g vet gem bereid in magnetron z toev||202|24.7|2.7|0.205|0|||
3258|Filodeeg onbereid||286|8|0.4|0.633|2.4|0||
3259|Melkdrank Yakult Plus||45|1.3|0|0.048|3.1|0||
3267|Bier Radler||39|0.4|0|0.005|0.1|5.7|1.6|alcohol
3268|Bier bok-|Bokbier|61|0.6|0|0.005|0.3|1.2|5.3|alcohol
3282|Yoghurt halfvolle lactosevrij||42|4.5|1|0.1|0|0||
3316|Yoghurtdrank Actimel vruchten|Drinkyoghurt Actimel vruchten|72|2.7|1|0.1|0.5|7.3||
3318|Koolvis (Alaska) rauw|Alaska pollak rauw|72|16.4|0.2|0.17|0|0||
3319|Koolvis (Alaska) gestoomd|Alaska pollak gestoomd|120|27.4|0.3|0.285|0|0||
3320|Garnalen roze gekookt|Noordse garnaal gekookt|70|15.4|0.2|1.47|0|0||
3321|Tongschar rauw||73|16.7|0.2|0.288|0|||
3322|Pangasius rauw||74|14.9|0.6|0.51|0|||
3323|Rostirondjes diepvries onbereid||178|2|0.8|1.083|3.4|1||
3324|Vleeswaren natriumarm||179|16.1|3.6|0.122|0.2|||
3325|Wafel rijst- naturel z zout|Rijstwafel naturel zonder zout|390|6.6|0.7|0.007|4.7|0||
3326|Tarwebrood volkoren fijn m pompoenpitten|Volkorenbrood fijnvolkoren m pompoenpitten|274|13.2|1.7|0.845|6.8|0||
3327|Tarwebrood gem v bruin en volkoren|Bruinbrood en volkorenbrood gem|237|10.5|0.4|0.985|5.8|0||
3328|Tarwebrood gem v bruin en volkoren m zaden|Bruinbrood en volkorenbrood gem m zaden|276|11.9|1.2|0.878|7.1|0||
3330|Halvarineproduct Vita d'Or Goed begin||347|0|8.8|0.33|0.1|0||
3331|Artisjokharten blik/glas||27|2.1|0.1|0.973|4.8|0||groente
3332|Sla romaine rauw|Bindsla/Sla bind-/Sla Romaanse/Sla Romeinse|17|1.2|0|0.02|2.1|0||groente
3333|Aardappel(product) naturel voorgekookt koelvers||80|1.7|0.1|0.2|1.7|0.6||
3334|Olie rijst-|Rijstolie/Rijstvliesolie|900|0|19.2|0|0|0||
3335|Olie frituur-|Frituurolie|900|0|10.7|0|0|0||
3336|Olijven gem in water blik/glas||122|0.9|1.7|3.897|5.6|||fruit
3340|Halvarine 40% vet <17 g verz vetz verrijkt m vit E gezouten||360|0|11.5|0.3|0|0||
3341|Meloen cantaloupe|Meloen kantaloep|38|0.8|0.1|0.04|0.9|0||fruit
3342|Bak- en braadvet Vita d'Or Vlees&jus vloeibaar||878|0.3|10.4|0.57|0|0||
3343|Saus chili-|Chilisaus|149|0.3|0.1|2.29|0.7|33.4||
3344|Saus knoflook- 30-<40% olie|Knoflooksaus 30-<40% olie|378|1|3.5|1.635|0.2|8.8||
3345|Runderrosbief (vleeswaar)||156|27.2|1.3|0.263|0|||
3346|Ontbijtproduct Special flakes m chocolade|Ontbijtgranen tarweflakes met chocolade|404|8.8|3.5|0.427|7.4|14.8||
3349|Saus bolognese- kant-en-klaar glas|Pastasaus bolognesesaus kant-en-klaar |101|4.3|1.3|1.127|0.8|3.9||
3350|Hagelslag chocolade- extra puur|Chocoladehagelslag extra puur|424|7.8|10.8|0.018|6.6|49||
3351|Marmelade|Jam marmelade|260|0.3|0|0.113|0.8|54.2||
3352|Soeppoeder||372|9.6|7.8|11.213|4|11.6||
3353|Zoutje luchtig mais- Organix Goodies||452|8.2|1.5|0.098|1.6|1.9||
3355|Vlokken chocolade- wit|Chocoladevlokken wit|458|5.9|8.6|0.22|0|68||
3356|Kaas Heks'n-|Heksenkaas|356|1.9|4.7|0.968|0.4|7.8||
3357|Siroop gember-|Gembersiroop|215|0|0.1|0.01|1.2|50.7||
3358|Schuimpje|Banaanschuimpje|366|2.1|0.1|0.048|0|76.8||
3359|Kokoswater naturel|Kokosnootwater|18|0|0|0.08|0|||fris
3360|Stroop appel- peren|Appel-perenstroop|253|1.1|0|0.075|3.8|52.5||
3362|Kaas Feta||274|16.6|15.8|2.47|0|||
3363|Nasischijf diepvries onbereid|Nasibal diepvries onbereid|197|5.3|1|1.6|0.7|3.2||
3364|Yoghurtdrank verrijkt m calcium|Drinkyoghurt verrijkt met calcium|55|1.8|0|0.103|0|6.5||
3366|Vruchtendrank m zuivel m suiker en zoetstof|Vruchtendrank met zuivel Zappie/Xoozz|32|0.1|0|0.04|0|7.8||fris
3367|Kroket oven- vlees diepvries onbereid|Ovenkroket vlees- diepvries onbereid|247|8.1|6.1|1.265|1.2|||
3368|Kaas room- m kruiden 25-30 g vet|Roomkaas met kruiden 25-30 g vet/Kaas verse met kruiden 25-30 g vet|291|5.3|18.6|1.38|0|0||
3369|IJs sorbet-|Sorbetijs|126|0.2|0|0.02|0.9|28.7||
3370|Kaas witte 45+|Witte saladekaas 45+ feta-achtig obv koemelk|247|17.1|12.8|2.84|0|0||
3371|Bitterbal oven- diepvries onbereid|Ovenbitterbal diepvries onbereid|246|7.9|6.2|1.238|1.2|1.1||
3372|Halvarineproduct Vita d'Or Bewust light||270|0|5.9|0.03|0.1|0||
3373|Broodje frikandel- bladerdeegbasis|Frikandelbroodje bladerdeegbasis|327|8|10.7|1.31|0.9|2.1||
3374|Focaccia|Brood focaccia|266|7.7|1.7|1.268|1.7|0||
3375|Zoutje bladerdeeg-|Zoute bladerdeegstengel/Bladerdeegzoutje|501|10|17|2|2.9|1.1||
3376|Olie sesam-|Sesamolie|898|0.2|14.5|0.005|0|0||
3377|Kaas Ricotta||141|8|6.7|0.41|0|0||
3378|Pinda's omhuld m melkchocolade|Melkchocoladepinda's|568|16.1|16.1|0.12|4.8|20.4||
3442|Ontbijtproduct Tresor Kellogg's|Ontbijtgranen Tresor Kellogg's|452|7.3|4.6|0.95|3.7|24.5||
3444|Ontbijtproduct Honey pops Kellogg's|Ontbijtgranen honey pops Kellogg's|384|5.2|0.4|0.4|4.6|22||
3445|Bessen goji- gedroogd|Gojibessen|343|14.3|0|0.745|13|0||
3446|Hennepzaad||592|31.6|4.6|0.013|4|0||
3447|Chiazaad gedroogd||443|16.5|3.3|0.04|34.4|0||
3448|Bessen moerbei- rauw|Moerbeibessen|45|1.4|0|0.025|1.7|||fruit
3449|Olie koolzaad-/raapzaad-|Koolzaadolie/Raapzaadolie|899|0|6.9|0|0|0||
3450|Munt vers||49|3.8|0.2|0.037|3.5|||
3451|Olie palm-|Palmolie/Palmvet|899|0|48.8|0|0|0||
5039|Koffie latte macchiato vers bereid||46|2.5|1.7|0.08|0|0||vocht
5040|Tarwebrood volkoren tijger-|Tijgerbrood volkoren/Volkorenbrood m gerstemoutmeel|238|10.8|0.5|0.978|6.4|0||
5041|Olie plantaardig gem||898|0.1|20.2|0|0|0||
5042|Drop m schuim||334|6.1|0.3|0.158|0.6|50.4||
5043|Tarwemaisbrood wit m zaden|Maisbrood wit m zaden|298|12.2|1.2|0.963|6|0||
5044|Tarwebrood wit gem v melk- en waterwit m zaden|Witbrood gem van melk- en waterwit m zaden|288|10.7|1.2|0.907|4.3|0||
5048|Aardappel(product) gekruid voorgekookt koelvers||80|1.7|0.1|0.71|1.7|0.6||
5049|Noten amandelen m vliesje ongezouten||622|25.4|3.6|0.005|10.2|0||
5050|Noten para- gezouten|Paranoten gezouten|687|14.3|16|1|7.5|0||
5051|Biscuit melk- AH/Jumbo||488|9.9|4.1|0.458|5.5|18.3||
5054|Thee automaat- m suiker||15|0|0|0.005|0|3.7||fris
5059|Koffie automaat- m suiker||16|0.2|0|0.003|0|3.8||fris
5062|Soep tomaten- m vermicelli|Tomatensoep met vermicelli|24|0.8|0.1|0.84|0.8|0.1||
5063|Biscuit ontbijt- Liga Belvita||446|7.7|1|1.042|5.5|23||
5064|Kikkers/muizen fondant m chocolade||393|1|3.2|0.122|0.9|77.5||
5065|Sap vruchten- Healthy People Cranberry|Vruchtensap Healthy People Cranberry|49|0.1|0|0.005|0|11.7||fris
5068|Bier Radler alcoholvrij||34|0.2|0|0.003|0|7.2||fris
5072|Rijst noten- rauw m geconfijt fruit, noten en zaden|Notenrijst onbereid|385|7.9|2.3|0.13|5.6|3.6||
5074|Salade kaas- lunch/borrel|Kaassalade lunch/borrel|422|9|9.2|1.64|0.4|4.3||
5079|Perzik m schil||40|1|0|0.003|2|0||fruit
5082|Vruchtendrank sap m water||22|0.2|0|0.005|0.1|4.9||fris
5083|Koek ontbijt- m chocolade|Ontbijtkoek met chocolade|316|2.8|1.7|0.517|3.5|35.1||
5084|Pap Nestle Pyjamapapje kant-en-klaar||83|2.3|0.5|0.062|0.4|2.4||
5088|Gehakt rul vegetarisch obv soja onbereid verrijkt m ijzer en vit B12 De Vegetarische Slager||125|24|0.1|1.3|6.4|2||
5089|Suiker poeder-|Poedersuiker|396|0|0|0.01|0|99||
5091|Chocolade gevuld m karamel Rolo||477|4.4|13.2|0.3|1.2|54.6||
5094|Varkensrollade (vleeswaar)||129|19.7|1.9|2.422|0.1|0.8||
5095|Cracker mini- naturel|Minicracker naturel|442|10.9|6.3|1.562|2.7|0||
5098|Cracker mini- m smaakje|Minicracker m smaakje|435|10.4|1.9|2.565|3.5|0||
5099|Aardappelschijfjes/-partjes ed gekruid diepvries onbereid|Aardappelpartjes/-schijfjes ed gekruid diepvries onbereid|134|2.5|0.4|0.503|2.5|0.6||
5100|Tapenade v tomaten||291|3.1|2.6|2.4|4|7.2||
5101|Drink rijst- z suiker|Rijstdrink|65|0.3|0.1|0.075|0.3|0||vocht
5102|Aioli|Saus knoflook- aoli/Knoflooksaus aioli|726|1.5|9.3|1.08|0.1|2||
5104|Knackebrod Oerknack Bolletje|Cracker knackebrod Oerknack Bolletje|427|15|2.3|1.02|7.5|3.3||
5106|Beschuit boeren-||440|16|2.9|0.55|8.5|4.9||
5110|Noten wal- gezouten|Walnoten gezouten|706|15.9|6.8|1|4.6|0||
5111|Noten macadamia gezouten|Macadamianoten gezouten|753|7.8|11.9|0.96|8|0||
5112|Noten pistache ongezouten|Pistachenoten ongezouten|592|23.8|5.6|0.015|9.5|0||
5113|Noten amandelen m vliesje gezouten||622|25.4|3.6|0.503|10.2|0||
5116|Drink amandel- m suiker verrijkt m calcium en vitamines|Amandeldrink Orignal/Amandeldrink naturel|23|0.4|0.1|0.125|0.2|2.9||vocht
5119|Drink amandel- z suiker verrijkt m calcium en vitamines|Amandeldrink ongezoet|13|0.3|0.1|0.147|0.2|0||vocht
5120|Kiwi gem||64|1|0.1|0.007|2|0||fruit
5121|Guacamole||153|1.7|2.4|0.6|2.6|0||
5122|Glazuur suiker-||354|0|0|0.01|0|88.4||
5126|Ontbijtproduct Cornflakes Plus/1 de Beste|Ontbijtgranen cornflakes Plus/1 de Beste|375|7.8|0.1|0.9|3.8|4.8||
5127|Boterproduct melange gezouten||675|0.7|37.2|1.1|0|0||
5133|Ontbijtproduct Honey hoops Crownfield|Ontbijtgranen Honey hoops Crownfield|386|9.1|0.5|0.2|7.7|19.7||
5134|Ontbijtproduct Chocoschelpjes G'woon|Ontbijtgranen Chocoschelpjes G'woon|381|10|0.3|0.72|6.4|19.9||
5139|Siroop vruchtenlimonade- m zoetstof Karvan Cevitam|Limonadesiroop/ranja met zoetstof Karvan Cevitam|25|0.2|0|0.168|0.1|5.5||fris
5140|Wafel rijst- m vruchtensmaak Organix|Rijstwafel met vruchtensmaak Organix|390|6.8|0.3|0.005|0.3|8.6||
5141|Tzatziki||156|4|5.3|0.963|0.6|0||
5143|Cake madeleine cakereepjes Lotus||424|6.2|8|0.82|4.5|22.2||
5146|Kruidnoten|Pepernoten|442|5.8|5.6|1.535|2|31.2||
5147|Chocolade extra puur||578|9.2|27.6|0.04|11.8|21.7||
5149|Bakmix voor pannenkoeken meergranen-|Pannenkoekenmix meergranen|339|11.4|0.3|0.65|10.2|0||
5152|IJs room- m karamel en noten|Roomijs met karamel en noten/Karamelijs met noten|243|3.2|8|0.275|0.3|20.2||
5153|Saus oester-|Oestersaus|105|1.5|0.1|8.367|0.3|20.2||
5156|Anijszaad||384|17.6|0.6|0.04|14.6|0||
5158|Noten pecan- gebrand m olie gezouten|Pecannoten gezouten gebrand|750|9.2|7.2|0.68|9.5|0||
5160|Rijst noten- gekookt m geconfijt fruit, noten en zaden|Notenrijst gekookt|206|5.6|1|0.018|2|1.8||
5163|Gehaktbal varkens- m ei en paneermeel rauw|Varkensgehaktbal m ei en paneermeel rauw|187|19.1|3.4|0.485|0.6|0||
5164|Ontbijtproduct Honingringetjes 1 de Beste|Ontbijtgranen honingringetjes 1 de Beste|381|9|0.5|0.64|6.5|19.4||
5165|Worst met-|Metworst|484|22.3|16.1|3.448|0.8|1.4||
5167|Bonen black eyed blik/glas|Zwartoogbonen blik/glas|126|7.8|0.2|0.25|5.7|0||peul
5168|Bonen bruine gekookt|Bruine bonen gekookt|108|6.1|0.1|0.005|8.1|0||peul
5169|Linzen bruine blik/glas||112|7.6|0.1|0.273|5.8|0||peul
5170|Bonen cannellini blik/glas|Cannellini bonen blik/glas|113|7.1|0.2|0.265|7.1|0||peul
5171|Bonen chili- blik/glas|Chilibonen blik/glas|106|6.3|0.1|0.708|5.1|||peul
5172|Kapucijners jonge blik/glas|Veldertjes blik/glas|93|5.7|0.1|0.33|5.5|0||peul
5173|Bonen kidney- rode gekookt|Rode kidneybonen gekookt|115|8.3|0.1|0.005|9.8|0||peul
5174|Linzen rode gekookt||110|7.7|0.1|0.005|4.8|0||peul
5175|Bonen witte gekookt|Witte bonen gekookt|113|7.8|0.2|0.005|9.9|0||peul
5176|Bonen zwarte blik/glas|Zwarte bonen blik/glas|113|7.9|0.2|0.238|8|0||peul
5177|Soep erwten- m vlees|Erwtensoep met vlees|77|4.9|1.1|0.415|2.8|0||
5182|Berenklauw bereid m vloeibaar frituurvet|Berenklauw snackbar/Berenklauw gefrituurd|213|10.3|4.8|1.62|1.2|0||
5183|Kipkorn bereid m vloeibaar vet|Kipkorn snackbar/Kipkorn gefrituurd|381|11.6|6.2|1.6|0.8|0.7||
5195|Vet kippen-|Kippenvet|900|0|29.5|0|0|0||
5196|Olie palmpit-|Palmpitolie|899|0|79.5|0|0|||
5234|Kaas Danish Blue|Blauwschimmelkaas Catello blue/Danablu ed|350|20.5|19.2|3.675|0|||
5235|Melk halfvolle verrijkt m calcium en vit D||47|3.5|1|0.118|0|||vocht
5236|Taart appel- zandtaardeeg gem|Appeltaart/appelgebak gemiddeld|225|2.9|4.7|0.223|1.6|10.3||
5237|Cake naturel gem||398|5.7|10.7|1.068|1|25.2||
5238|Bladerdeeg gem bereid||500|7.8|6.3|1.55|1.8|0||
5239|Cake appel- gem|Appelcake gemiddeld|261|3.5|6.5|0.645|1.3|15.1||
5240|Appelflap gem||307|3.6|4.4|0.682|1.7|6.6||
5241|Irish coffee||166|0.7|5.7|0.028|0|5.9|8.3|alcohol
5242|Cake chocolade- gem|Chocoladecake gem|396|5.7|9|0.92|2.3|30.8||
5244|Kaasfondue huishoudelijk bereid||323|21.4|15.8|0.89|0|0.2|1.7|
5245|Melk chocolade- halfvolle m zoetstof|Chocolademelk halfvolle met zoetstof|48|3.3|1.1|0.113|0.5|0||vocht
5246|Wijn alcoholvrij||23|0.1|0.1|0.052|0|5.1||fris
5247|Plantaardig alternatief voor yoghurt obv soja z suiker verrijkt m calcium en vitamines|Yoghurtvariatie obv soja naturel ongezoet verrijkt m calcium en vitamines|39|4|0.4|0.24|0.9|0||
5248|Cheesecake|Taart met kwark/roomkaas uit de oven|320|5.4|13.6|0.42|0.6|16.5||
5249|Popcorn zoute kant-en-klaar (gepoft m olie)||505|8.4|5.2|1.838|9|0||
5251|Popcorn zoete kant-en-klaar (gepoft m olie)||419|4.7|1.1|0.003|4.6|48||
5253|Azijn balsamico||123|0.7|0|0.043|0||0.1|
5254|Carrotcake|Worteltaart|357|4.5|6.3|0.55|1.5|24.1||
5255|Bananenbrood|Banana bread|298|4.7|5.7|0.56|2.1|12.9||
5256|Paneermeel kruiden-|Kruidenpaneermeel|343|10.3|0.7|11.45|3.9|8.2||
5257|Peper zoete gevuld m roomkaas||161|3.6|9.3|1.075|0.9|0.3||
5258|Hagelslag chocolade- mix wit en melk|Chocoladehagelslag mix wit en melk/Hagelmix melk|452|5.8|8.5|0.158|2.4|62||
5260|Vlokken chocolade- mix wit en melk|Chocoladevlokken mix wit en melk|456|5.9|9|0.173|1.8|64.5||
5261|Skyr m vruchten magere|Vruchtenyoghurt Skyr (IJslandse stijl) mager|71|9.3|0|0.128|0.1|4.3||
5262|Bakmix voor cake naturel|Cakemix naturel|372|5|0.1|0.292|2.1|50.8||
5263|Bamigroenten rauw|Bamipakket rauw|27|1.8|0|0.015|2.2|0||groente
5264|Cracker luchtige naturel||380|13|0.7|1.285|4.2|4.6||
5265|Tonijn m groente en tomatensaus in blik||98|11.7|0.5|1.113|0.6|2.9||
5266|Zeevruchten bereid|Zeebanket bereid/Fruits de mer bereid|112|16.9|0.6|1.752|0.1|0.6||
5267|Groente roerbakmix champignon rauw|Champignon roerbakgroente rauw|25|1.7|0.1|0.018|2.3|0||groente
5268|Groente roerbakmix Hollandse rauw|Hollandse roerbakgroente rauw|27|1.5|0.1|0.028|2.5|0||groente
5269|Groente roerbakmix Italiaanse rauw|Italiaanse roerbakgroente rauw|28|1.2|0.1|0.018|2.4|0||groente
5270|Groente roerbakmix oosterse rauw|Oosterse roerbakgroente rauw|29|1.7|0|0.015|2.5|0||groente
5271|Yoghurt Griekse magere||56|8.2|0|0.147|0|0||
5272|Koek ontbijt- z suiker|Ontbijtkoek zonder suiker/Ontbijtkoek suikervrij|238|2.9|0.2|0.517|17|0||
5273|Fruitreep m noten||424|7.8|2.5|0.1|6.5|0||
5275|Pindakaas 100% pinda's ongezouten||611|26.5|7.1|0.003|8.6|0||
5277|Vet dierlijk gem||897|0|43.2|0|0|0||
5279|Vruchten bos- gem|Bosvruchten gem/Rood fruit gem|39|0.9|0|0.005|2.6|0||fruit
5280|Kalfsvlees gem rauw||127|21.3|1.7|0.635|0|0||
5286|Zout bakkers- m toegevoegd jodium|Bakkerszout met toegevoegd jodium|0|0|0|97.5|0|0||
5290|Cacaopoeder magere||332|23.4|6.5|0.05|45|||
5292|Pasta noten- 100% noten ongezouten|Notenpasta|639|19.8|5.6|0.015|6.6|0||
5294|IJs yoghurt- m vruchten|Yoghurtijs m vruchten|165|2.6|4.2|0.088|0.9|17.3||
5295|Skyr naturel magere|Yoghurt Skyr (IJslandse stijl) naturel mager|60|10.6|0|0.09|0|0||
5299|Bakmix voor appeltaart|Appeltaartmix|371|6|0.1|1|5.8|32.9||
5300|Bakmix voor kwarktaart|Kwarktaartmix|438|7.7|1.9|0.508|1.1|42||
5304|Frites groente- voorgebakken diepvries onbereid|Groentenfrites/Groentenpatat/Groentefriet voorgebakken diepvries onbereid|142|2.2|0.8|0.388|5.2|0||groente
5305|Soeppoeder 1-kops soep||372|9.6|7.8|11.213|4|11.6||
5306|Melk volle lactosevrij|Melk lactosevrij vol|64|3.4|2.3|0.11|0|||vocht
5315|Zoetstof intensief obv koolhydraten als vulmiddel||358|2.8|0|0.085|1.1|48||
5317|Witlof m ham en kaas uit de oven||101|8.1|3.9|0.682|0.7|0.1||
5318|Ratatouille bereid z vlees||56|1.1|0.6|0.01|1.7|0||
5319|Bonenschotel m groente in tomatensaus blik/glas/zak||71|3.4|0.2|0.72|4.2|0.3||
5320|Stoofperen bereid m gezoet kookvocht|Peer stoof- met vocht|58|0.2|0|0.003|1.1|5||fruit
5321|Omelet/roerei||161|10.2|3.6|0.307|0|0||
5322|Omelet ham-kaas|Omelet kaas-ham|209|11.5|5.6|0.575|0|0||
5323|Omelet m aardappel Spaanse tortilla||137|6|2|0.16|1|0||
5324|Omelet m aardappel, groente en spek Spaanse tortilla|Boerenomelet|126|6.5|2.8|0.618|1.1|0||
5325|Bobotie z rijst||129|7|4.2|0.662|1.1|1.9||
5326|Mosselen rauw||67|11.1|0.5|1.005|0|||
5328|Saus carbonara- huishoudelijk bereid|Pastasaus carbonarasaus huishoudelijk bereid|284|13.5|13.4|1.343|0|0||
5329|Hachee|Stoofvlees met uien|98|8|1.4|0.062|0.6|0||
5330|Knoflook bereid z vet|Knoflook geroosterd|127|5.6|0|0.043|2.7|0||groente
5337|Paprika gevuld m gehakt||145|5.7|2.6|0.238|1.4|0.5||
5339|Yoghurt geiten- volle|Geitenyoghurt volle|74|3.7|2.9|0.1|0|0||
5340|IJs room- chocolade|Chocoladeroomijs|226|3.5|6.2|0.098|1.9|15.4||
5341|Shaslick spies varkensvlees m groente bereid|Sjaslik/schaschlik varkensspies met groente bereid|75|12.8|0.6|0.077|0.7|0||
5342|Viscuisine koolvis m paneermeel-kruidenkorst bereid||217|16.3|2.5|0.86|1.3|0||
5345|IJs room- vanille|Vanilleroomijs|220|3|7.8|0.115|0.6|15.4||
5346|IJs vanille-|Vanilleijs/Schepijs vanille-|212|2.9|8.3|0.13|0.4|15.7||
5347|IJs room- m vruchten|Vruchtenijs/Aardbeienijs|194|2.7|5.3|0.1|0.9|17.5||
5348|IJs room/vanille- cornet m vruchten|IJs Cornetto e.d.|269|3.1|7.1|0.158|0.9|14.2||
5349|Bakmix voor pannenkoeken volkoren-|Pannenkoekenmix volkoren|347|12.2|0.6|0.843|9.9|0||
5352|Broodje gezond v witbrood||218|11.7|3.7|1.002|1.5|0||
5353|Mousse chocolade- kant-en-klaar|Chocolademousse kant-en-klaar|189|5.3|5|0.122|2.3|15.5||
5354|Tosti ham-kaas v witbrood||253|12.7|4.6|1.328|1.5|0.1||
5355|Broodje hamburger huishoudelijk bereid||213|10.8|3.4|1.19|1.3|1.9||
5356|Frikandel speciaal||230|10.2|4.5|2.093|1.7|3.2||
5358|Salade Griekse z dressing||81|4.7|3.2|0.912|1.3|0||
5359|Risotto bereid||196|5.8|2.2|0.7|0.7|0.1||
5360|Sushi m zalm en komkommer||133|5.5|0.4|0.122|1.2|2||
5363|Wrap m kip||166|13.2|1.1|0.79|1.8|0.8||
5364|Aardpeer rauw|Topinamboer rauw/Jeruzalem artisjok rauw|75|2|0.2|0.013|4.3|0||
5369|Meloen gem||31|0.5|0|0.025|0.5|0||fruit
5370|Candybar gem||478|5.4|10.9|0.42|1.5|50.4||
5371|Pindarotsjes||582|15.8|14.3|0.052|5.9|20.7||
5372|Snoepmix||328|5.8|0.2|0.15|0.5|52.2||
5376|Siroop vruchtenlimonade- m suiker en zoetstof 30-35 g KH|Limonadesiroop/ranja m suiker en zoetst 30-35 g KH|134|0|0|0|0|32.8||fris
5378|Wentelteefje v wit tarwebrood||199|5.9|3.5|0.568|1|4||
5382|Pannenkoek spek- koelvers|Spekpannenkoek kant-en-klaar supermarkt|210|6.6|3.5|1.218|1|0.3||
5386|Salade nicoise m dressing|Salade met vis, ei en slasaus (nicoise)|75|4.4|0.8|0.455|2.1|0.5||
5393|Pastagerecht carbonara huishoudelijk bereid||182|7.5|3.8|0.383|1|0||
5394|Frites speciaal|Patat/friet speciaal met saus en uitjes|249|2.6|3|0.325|2.8|2.5||
5395|Frites m sauzen en uitjes|Patatje oorlog/friet oorlog met saus en uitjes|255|3.1|3.1|0.335|2.8|2||
5396|Frites kapsalon|Friet/patat kapsalon|216|9.6|3.3|0.84|1.2|1.7||
5397|Noodles instant onbereid|Instantnoedels onbereid|461|10.2|3.3|3.732|3.6|4.3||
5398|Quiche Lorraine|Taart hartige met ui en spek|296|11.7|8.1|1.28|0.8|0||
5401|Stamppot boerenkool m rookworst en spekjes|Boerenkoolstamppot met rookworst en spekjes|137|5.2|3.1|0.628|1.6|0||
5402|Stamppot rauwe andijvie m gehaktbal en spekjes|Andijviestamppot met gehaktbal en spekjes|101|5.2|1.2|0.22|1.4|0||
5404|Zaden en pitten gem||562|19.1|5|0.055|20.5|0||
5407|Spread fruit-|Jam 33% minder suiker/fruitspread|162|0.5|0|0.025|1.8|32.6||
5408|Vruchtendrank Dubbeldrank||45|0.2|0|0.003|0.3|10.8||fris
5409|Margarineproduct 60% vet <17g verz vetz gezouten||536|0|13.7|0.395|0|0||
5410|Halvarine Blue Band||357|0.3|11.5|0.32|0.1|0||
5411|Glutenvrij brood donker|Glutenvrij bruinbrood|205|4.1|0.3|0.79|8.3|0||
5412|Glutenvrij brood licht|Glutenvrij witbrood|212|4.1|0.3|0.858|6.1|0||
5413|Glutenvrij brood meerzaden|Glutenvrij meerzadenbrood|236|5|0.8|0.878|9.7|0||
5414|Glutenvrij brood zuurdesem|Glutenvrij zuurdesembrood|266|4.3|0.5|1.3|7.7|0||
5415|Kruiden tuin- vers gem|Groene kruiden vers gemiddeld|43|3.3|0.2|0.06|3.2|||
5416|Margarineproduct 45% vet <17 g verz vetz ongezouten||406|0.2|8.6|0.015|0|0||
5417|Gnocchi gekookt||155|3.5|0.1|0.45|1.8|0||
5418|Gnocchi onbereid||174|3.9|0.1|0.883|1.9|0||
5420|Limonade vruchten- m suiker en zoetstof 7-9 g KH|Frisdrank met suiker en zoetstof 7-9 g KH|31|0|0|0.015|0|7.6||fris
5421|Halvarineproduct Albert Heijn light||270|0|6|0|0|0||
5422|Halvarineproduct Albert Heijn Goed Begin||351|0|9.4|0.3|0|0||
5423|Halvarineproduct Jumbo Goed Begin||347|0.1|11.4|0.21|0|0||
5424|Halvarine Jumbo||356|0.1|11.9|0.31|0|0||
5425|Smeltjus bereid||260|0.4|15.4|1.367|0|0||
5427|Drink haver- z suiker verrijkt m calcium en vitamines|Haverdrink m calcium en vitamines|44|0.5|0.1|0.098|1|0||vocht
5428|Bonen bruine blik/glas geen zout toegevoegd|Bruine bonen blik/glas zonder toegevoegd zout|118|8|0.2|0.01|7.2|||peul
5429|Linzen blik/glas geen zout toegevoegd|Linzen blik/glas zonder toegevoegd zout|93|7.7|0.1|0.003|3.8|||peul
5430|Erwten kikker- blik/glas geen zout toegevoegd|Kikkererwten blik/glas zonder toegevoegd zout|117|6.8|0.3|0.01|6.5|||peul
5431|Bonen kidney- rode blik/glas geen zout toegevoegd|Kidneybonen rode blik/glas zonder toegevoegd zout|102|7.7|0.1|0.005|6.6|||peul
5432|Pizza m mozzarella Margherita|Pizza Margherita/Pizza caprese/Pizza mozzarella|203|7.5|3.4|1.097|1.7|0||
5437|Pizza quattro formaggi|Pizza 4 kazen|233|9.2|5.1|1.113|1.7|0||
5440|Peulvruchten gem gekookt||117|8.2|0.3|0.007|7.6|0||peul
5448|Groente hutspot- rauw|Hutspotgroente rauw|35|0.9|0.1|0.058|3.1|0||groente
5449|Groente hutspot- gekookt|Hutspotgroente gekookt|34|0.8|0.1|0.05|2.7|0||groente
5450|Groente roerbakmix Mexicaanse rauw|Mexicaanse roerbakgroente rauw|51|2.7|0.1|0.107|3.6|0||groente
5451|Groente roerbakmix Mexicaanse gekookt|Mexicaanse roerbakgroente gekookt|48|2.4|0.1|0.107|3.4|0||groente
5456|Taco m gehakt en bonen||152|7.4|2|0.642|3.2|0.8||
5457|Burrito m gehakt|Enchilada m gehakt|205|9.4|6.1|1.045|1.6|0.9||
5458|Lasagne groenten- koelverse maaltijd||112|3.3|1.7|0.825|1.2|0.6||
5459|Ui rode rauw||37|1.3|0.1|0.007|2.5|0||groente
5460|Broodje cheeseburger kant-en-klaar||240|12.7|5.1|1.49|1.9|1.3||
5461|Ui rode gekookt||43|1.7|0|0.007|2.1|0||groente
5462|Wafel mais- naturel m zout|Maiswafel m zout|385|7.4|0.1|0.338|2.5|0||
5463|Drink haver- z suiker|Haverdrink z suiker|40|0.3|0.1|0.077|0.5|0||vocht
5464|Drink amandel- z suiker|Amandeldrink z suiker|26|0.9|0.1|0.103|0.2|0||vocht
5465|Plantaardig alternatief voor Goudse kaas obv kokosolie|Veganistische kaas|268|0.3|18.2|1.975|1.7|0||
5466|Plantaardig alternatief voor Goudse kaas obv kokosolie verrijkt m Ca en Vit B12|Veganistische kaas verrijkt m Ca en vit B12|286|0.1|18|2.067|1.7|0||
5467|Hummus m groente|Hoemoes m groente/Kikkererwtenspread m groente|251|5.3|3.6|1.06|7|3.2||
5468|Soepstengel volkoren||385|14.1|1|1.433|11.3|0||
5469|Saus sate- geconcentreerd|Pindasaus geconcentreerd/Satesaus geconcentreerd|437|13.5|3.8|1.95|3.3|25||
5470|Saus soja-|Sojasaus|40|5.5|0|11.95|0.1|0.6||
5471|Saus wok- teriyaki|Woksaus teriyaki|164|1.9|0|4.942|0.5|32.3||
5473|Zoutje luchtig aardappelbasis|Zoutje luchtig Heartbreakers/Pom Bar e.d.|514|3.6|3|1.775|2.5|2.1||
5474|Drink kokos- m suiker verrijkt m calcium en vitamines|Kokosdrink m suiker verrijkt m calcium en vitamines|25|0.2|1.2|0.092|0.1|1.8||vocht
5475|Kipschnitzel krokant rauw|Kipkrokantschnitzel|265|13.6|3|1.188|1.2|0.7||
5478|Worst boterham- vegetarisch||173|8.7|2.5|2.325|4.2|1.9||
5479|Pate/smeerworst vegetarisch obv soja/erwt||235|6.8|3.8|1.6|3.6|1.8||
5482|Wrap/tortilla obv tarwe volkoren||277|8.8|0.9|0.825|7.9|0||
5485|Reepjes/stukjes vegetarisch obv soja/tarwe onbereid||171|20.3|1.3|1.25|6.8|1.6||
5489|Margarineproduct Becel Romig 60% vet||544|0.5|11.5|0.2|0|0||
5490|Halvarineproduct 20% vet <10g verz vetz gezouten||180|0|6.2|0.82|0|0||
5491|Muesli krokante m fruit verrijkt m vezel|Cruesli e.d./granola m fruit verrijkt m vezel|430|8.2|5.8|0.052|12.3|8.3||
5493|Asperge groene gekookt||27|2.7|0.1|0.007|2.2|0||groente
5494|Noten gemengd m cranberry ongezouten||555|15|4.5|0.013|6.3|10.1||
5495|Muesli krokante m noten verrijkt m vezel|Cruesli e.d./granola m noten verrijkt m vezel|456|9.8|5.9|0.168|12.2|7.3||
5496|Muesli krokante m chocolade verrijkt m vezel|Cruesli e.d./granola m chocolade verrijkt m vezel|448|9.4|7.7|0.198|12.3|12.5||
5497|Kokos geraspt gedroogd||674|7.1|49.4|0.072|14.4|0||
5498|Seroendeng||609|12.9|27.4|1.315|10.3|9.9||
5499|Bouillon geconcentreerd m groente of vlees pot||53|5.7|0.6|2.993|1|0.6||
5505|Peulvruchten gem gedroogd||335|23.1|0.7|0.028|16.4|0||
5507|Eiwitreep m pinda||506|22.2|5.9|0.772|9.8|14||
5508|Eiwitreep m chocola m zoetstof||369|36.7|9.1|0.46|8.5|0||
5509|Saus wok- zoetzure|Woksaus zoetzure|169|1.1|0.2|3.59|0.8|25.5||
5510|Koek ontbijt- verrijkt m vezel|Ontbijtkoek verrijkt m vezel|285|2.8|0|0.645|8.1|31.8||
5511|Graanreep Sultana Good Morning||451|7.7|6.3|0.83|4.2|18.2||
5512|Mueslireep verrijkt m vezel|Granenreep/havermoutreep verrijkt m vezel|444|9.4|6.2|0.598|12.7|13.6||
5513|Biscuit fruit- verrijkt m vezel|Fruitbiscuit verrijkt m vezel|388|6.9|1.3|0.435|6.1|13||
5514|Biscuit meergranen- diverse smaken verrijkt m vezel, vit en min||389|8|1.6|0.415|9.2|12||
5515|Groenteballetjes/-burgers vegetarisch obv soja onbereid verrijkt m ijzer en vit B12|Groenteschijf/-burger|146|14.9|1|1.55|5.8|0||
5516|Kaas komijne- 48+ gem|Komijnekaas|370|22.9|19.7|1.663|0.1|0||
5517|Meel Johannesbroodpit-|Carobmeel/E410|187|3.2|0|0.23|74.7|0||
5518|Couscous volkoren rauw|Couscous volkoren onbereid|342|12.1|0.3|0.05|8.4|0||
5519|Tofu onbereid|Tahoe onbereid/sojakaas vegetarisch onbereid|119|12.4|0.8|0.037|2|||
5522|Knolraap rauw|Meiknolletje rauw/Meiraap rauw|31|0.9|0|0.037|2.7|||groente
5523|Knolraap gekookt|Meiknolletje gekookt/Meiraap gekookt|17|0.6|0|0.07|2.2|||groente
5524|Varkensvlees gem rauw||201|19|5|0.878|0.2|0.4||
5527|Vis mager <5 g vet gem bereid in magnetron z toevoegingen||112|23.4|0.5|0.367|0|0||
5530|Saus bolognese- huishoudelijk bereid||126|7.4|2.8|0.455|1.3|0.4||
5531|Spaghetti bolognese m kaas huishoudelijk bereid|Pasta bolognese m kaas huishoudelijk bereid|149|7.7|2.5|0.338|1.3|0.2||
5532|Salade maaltijd- m kip, pasta en dressing|Maaltijdsalade kip m pasta en dressing|127|5.1|1.4|0.765|1|0.7||
5533|Salade aardappel-|Aardappelsalade|180|1.4|1.2|1.06|1.1|2.6||
5534|Tosti ham-kaas v bruin/volkoren brood||246|13.5|4.7|1.308|3.3|0.1||
5537|Pepers in zuur in blik/glas|Jalapeno pepers in zuur|14|0.8|0|2.647|0.8|0||groente
5538|Kwark magere lactosevrij||57|9.8|0.2|0.092|0|||
5539|Couscous volkoren gekookt||114|4|0.1|0.02|2.8|0||
5540|Strooigoed||411|5.2|3.8|1.06|1.4|42.3||
5542|Drink soja- vruchten/vanille m suiker verrijkt m calcium en vitamines|Sojadrink vanille/vrucnten gezoet verrijkt|55|2.8|0.2|0.095|0.6|||vocht
5543|Drink kokos- z suiker||26|0.3|1.7|0.12|1|||vocht
5544|Jackfruit in water blik||18|1|0|0.925|4.9|||fruit
5545|Plantaardig alternatief voor yoghurt obv kokos z suiker||150|1.5|12.2|0.025|0.5|||
5546|Tofureepjes/-blokjes gekruid onbereid|Tahoereepjes/-blokjes gekruid vegetarisch onbereid|213|15.7|2.4|0.875|2.3|||
5547|Falafel onbereid|Falafel vegetarisch onbereid|231|9.1|0.6|1.25|8.8|||
5548|Kaasschnitzel vegetarisch onbereid||291|11.4|5.8|1.625|2.4|||
5549|Balletjes/burgers vegetarisch obv soja/tarwe onbereid||177|19.6|0.8|1.2|6|||
5550|Vissticks vegetarisch obv rijst/tarwe onbereid||223|4.9|0.6|1.05|2.9|||
5551|Balletjes/burgers vegetarisch obv soja/tarwe onbereid verrijkt m ijzer en vit B12||190|16.9|0.6|1.45|5.1|||
5552|Balletjes/burgers vegetarisch obv erwt onbereid||209|15.6|1|1.075|2.3|||
5553|Groenteballetjes/-burgers vegetarisch obv soja onbereid||194|10.4|2|1.225|5.2|||
5554|Reepjes/stukjes vegetarisch obv soja/tarwe onbereid verrijkt m ijzer en vit B12||178|20.4|0.9|1.55|4.6|||
5555|Nuggets vegetarisch obv tarwe/erwt diepvries onbereid||288|8.4|3|1.225|3.6|||
5556|Filet americain vegetarisch obv melk verrijkt m ijzer||275|7.8|1.8|1.35|3.2|||
5557|Kroket oven- vegetarisch diepvries onbereid|Ovenkroket vegetarisch diepvries onbereid|261|5.2|2.9|1.225|3.1|||
5558|Dextrose tabletten niet verrijkt||369|0|0.3|0.01||82||
5559|Rempejek pindakoekje|Koek pinda- rempejek|579|14.4|5.8|2.94|4.2|2.5||
5560|Bitterbal bereid m vloeibaar frituurvet|Bitterbal snackbar/Bitterbal gefrituurd|362|9.9|7.3|1.633|1.7|2.7||
5561|Gehakt rul vegetarisch obv soja onbereid verrijkt m ijzer en vit B12||110|21.8|0|1.1|8.4|||
5562|Margarine 80% vet >24 g verz vetz gezouten in NEVO recepten||719|0.1|34.3|1.215|0|0||
5563|Worst braad- vegetarisch obv erwt onbereid||237|16|3.4|1.3|4.3|||
5564|Worst braad- vegetarisch obv soja/tarwe onbereid verrijkt m ijzer en vit B12||178|14.1|2.1|1.3|1|||
5565|Schnitzel/burger vegetarisch obv melk onbereid verrijkt m ijzer|Schnitzel/burger Valess|172|11.4|0.8|1.175|3.9|0||
5566|Burger vegetarisch gevuld m groente en kaas onbereid||216|9|2.9|0.825|3.1|||
5567|Cracker luchtige volkoren||355|10|0.7|1.177|12.7|||
5569|Plantaardig alternatief voor room obv haver|Haverroomalternatief|136|0.8|2.1|0.118|0.4|||
5571|Drink soja- chocolade m suiker verrijkt m calcium en vitamines|Sojadrink chocolade gezoet verrijkt|60|3|0.4|0.14|0.9|7.3||vocht
5572|Spekjes vegetarisch onbereid||185|15|2|2.643|2.7|||
5573|Tempeh onbereid|Tempeh vegetarisch product onbereid|128|17.6|0.7|0.098|6.2|||
5574|Bakmix voor oliebollen|Oliebollenmix|369|11|0.2|1.7|3.8|7.5||
5575|Kaas 35+||302|27.3|13.7|1.653|0|0||
5576|Bloem spelt-|Speltbloem/Speltmeel wit|348|13.2|0.3|0|5.1|0||
5577|Meel spelt- volkoren|Speltmeel volkoren|332|14.4|0.3|0.003|15.3|0||
5579|Meel amandel-|Amandelmeel|638|25.3|3.7|0.02|10.1|0||
5580|Meel tarwegries-|Meel gries- tarwe/Griesmeel tarwe-|338|10.8|0.3|0.003|10.4|0||
5581|Meel haver- volkoren|Volkoren havermeel|364|13.4|1.1|0.003|9.9|0||
5582|Vlokken spelt-|Speltvlokken|340|12.9|0.3|0.003|11.6|0||
5583|Vlokken gerst-|Gerstvlokken/Gerstevlokken|332|7.9|0.4|0.007|14.9|0||
5584|Meel rijst- volkoren|Volkoren rijstmeel|355|8.1|0.6|0.003|6.2|0||
5585|Bakmix voor pannenkoeken glutenvrij|Pannenkoekenmix glutenvrij|344|4.9|0.1|1|0.9|2.3||
5586|Meel kokos-|Kokosmeel|343|20.1|11.1|0.103|37.7|0||
5587|Pannenkoek kant-en-klaar naturel||226|5.3|1|0.675|2.1|2.7||
5589|Poffertjes kant-en-klaar naturel||291|5.5|1.2|0.85|2.3|2.9||
5591|Wrap/tortilla obv tarwe en wortel|Wortelwrap/Worteltortilla|288|9.8|0.7|1.025|5.1|2.5||
5592|Muesli m fruit en noten||365|9.1|2.5|0.02|9.6|0||
5593|Muesli krokante naturel|Cruesli/Granola naturel|422|10.8|1|0.015|8.5|14.4||
5594|Muesli krokante m fruit|Cruesli e.d. m fruit/Granola m fruit|419|8.9|1.9|0.022|9.3|9.3||
5595|Muesli m fruit zaden en pitten||359|11.4|3.1|0.01|12.7|0||
5596|Pannenkoek glutenvrij huishoudelijk bereid||171|5.1|2.7|0.44|0.2|0.6||
5597|Poffertjes huishoudelijk bereid||154|5.7|1.3|0.445|1.5|0||
5598|Bakmix voor brood wit glutenvrij|Broodmix wit glutenvrij|354|5.4|0.2|0.625|3.9|1.3||
5599|Bakmix voor brood bruin/meergranen glutenvrij|Broodmix bruin/meergranen glutenvrij|369|6|0.4|1.1|4.1|3.2||
5602|Garnalen gemarineerde|Garnalen knoflook-/Garnalen wok-/Knoflookgarnaal|184|12.7|3|1.42|0.3|0.2||
5604|Ontbijtproduct Special flakes naturel|Ontbijtgranen Special flakes naturel|377|9.9|0.2|0.51|6.8|4.5||
5605|Ontbijtproduct 7 granen ontbijt|Ontbijtgranen 7 granen ontbijt|342|12.1|0.3|0.3|8.9|0||
5609|Champignon gebakken z vet||26|4.4|0.1|0.028|0.9|0||groente
5610|Bonen lupine- gedroogd||324|33.1|0.9|0.06|47.4|||`;
