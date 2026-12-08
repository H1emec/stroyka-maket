/* Переключатель языка RUS / ENG / ARM. Русский текст страниц — исходный, переводы подставляются на лету. */
(() => {
  const DICT = {
"Демонстрационный макет, не официальный сайт HAY Develop. Комплексы Skyline Towers, Green Park и City Lights и их цены вымышлены.": ["Demo mock-up, not the official HAY Develop website. Skyline Towers, Green Park and City Lights and their prices are fictional.", "Ցուցադրական մակետ է, ոչ HAY Develop-ի պաշտոնական կայքը։ Skyline Towers, Green Park և City Lights համալիրները և դրանց գները հորինված են։"],
"первый взнос": ["down payment", "կանխավճար"],
", без процентов": [", interest-free", ", առանց տոկոսի"],
"Вид планировки": ["Floor plan view", "Հատակագծի տեսք"],
"#D-планировка": ["#D plan", "#D հատակագիծ"],
"План застройщика": ["Developer's plan", "Կառուցապատողի հատակագիծ"],
"#D-планировка демонстрационная. Точная планировка — на плане застройщика, подписи на нём на армянском.": ["The #D plan is illustrative. The exact layout is on the developer's plan, labelled in Armenian.", "#D հատակագիծը ցուցադրական է։ Ճշգրիտ հատակագիծը կառուցապատողի գծագրում է, գրառումները հայերեն են։"],
"Архитектор проекта": ["Project architect", "Նախագծի ճարտարապետ"],
"Архитектура": ["Architecture", "Ճարտարապետություն"],
"без процентов": ["interest-free", "առանց տոկոսի"],
"Ереван, Арабкир, ул. Эмина #": ["# Emin St, Arabkir, Yerevan", "Երևան, Արաբկիր, Էմինի փ. #"],
"Ереван, Арабкир, ул. Светланы Григорян #": ["# Svetlana Grigoryan St, Arabkir, Yerevan", "Երևան, Արաբկիր, Սվետլանա Գրիգորյան փ. #"],
"Этаж #–#": ["Floor #–#", "Հարկ #–#"],
"I квартал #": ["Q1 #", "# թ. I եռամսյակ"],
"Смотреть квартиры": ["See apartments", "Դիտել բնակարանները"],
"Цены": ["Prices", "Գներ"],
"Жилой комплекс премиум-класса в районе Арабкир: два корпуса по # этажей с фасадами из натурального камня и собственным парком около # м².": ["A premium residential complex in Arabkir: two # floor buildings with natural stone facades and a private park of about # m².", "Պրեմիում դասի բնակելի համալիր Արաբկիրում. # հարկանի երկու մասնաշենք՝ բնական քարից ճակատներով և մոտ # մ² սեփական այգով։"],
"Квартир в проекте": ["Apartments in the project", "Բնակարաններ նախագծում"],
"Монолитный железобетонный каркас": ["Monolithic reinforced concrete frame", "Մոնոլիտ երկաթբետոնե կարկաս"],
"Фасады": ["Facades", "Ճակատներ"],
"Натуральный камень": ["Natural stone", "Բնական քար"],
"Отделка": ["Finishing", "Հարդարում"],
"Предчистовая": ["Pre-finish", "Նախահարդարում"],
"Паркинг": ["Parking", "Ավտոկայանատեղի"],
"Подземный, три уровня": ["Underground, three levels", "Ստորգետնյա, երեք մակարդակ"],
"Класс": ["Class", "Դաս"],
"Премиум": ["Premium", "Պրեմիում"],
"Архитектор": ["Architect", "Ճարտարապետ"],
"Собственный парк около # м²": ["Private park of about # m²", "Մոտ # մ² սեփական այգի"],
"Фитнес-зал и SPA": ["Gym and SPA", "Ֆիթնես սրահ և SPA"],
"# террас на крыше с панорамным видом": ["# rooftop terraces with panoramic views", "# տանիքի տեռաս համայնապատկերային տեսարանով"],
"Лифты с доступом к паркингу": ["Lifts with access to the parking", "Վերելակներ դեպի ավտոկայանատեղի"],
"Детские и семейные зоны": ["Children's and family areas", "Մանկական և ընտանեկան գոտիներ"],
"Озеленённые прогулочные пространства": ["Green walking areas", "Կանաչապատ զբոսավայրեր"],
"Коммерческие помещения": ["Commercial spaces", "Կոմերցիոն տարածքներ"],
"Планировки": ["Floor plans", "Հատակագծեր"],
"Цены и наличие": ["Prices and availability", "Գներ և առկայություն"],
"Цены и наличие по данным wse.am на # декабря # года. Актуальные уточняйте в отделе продаж.": ["Prices and availability according to wse.am as of December #, #. Please check current figures with the sales office.", "Գները և առկայությունը՝ ըստ wse.am-ի, #.12.# դրությամբ։ Արդի տվյալները ճշտեք վաճառքի բաժնում։"],
"Цена": ["Price", "Գին"],
"За м²": ["Per m²", "Մ²-ի գինը"],
"продана": ["sold", "վաճառված"],
"Детский сад": ["Kindergarten", "Մանկապարտեզ"],
"# минуты пешком": ["# minutes on foot", "# րոպե ոտքով"],
"Университет": ["University", "Համալսարան"],
"Площадь Республики": ["Republic Square", "Հանրապետության հրապարակ"],
"# км по прямой": ["# km in a straight line", "# կմ ուղիղ գծով"],
"Рассрочка #/#/#": ["#/#/# instalment plan", "#/#/# ապառիկ"],
"От застройщика, без банка и процентов.": ["From the developer, no bank and no interest.", "Կառուցապատողից, առանց բանկի և տոկոսի։"],
"От застройщика, без банка и процентов. Расчёт предварительный и не является офертой.": ["From the developer, no bank and no interest. The calculation is preliminary and is not an offer.", "Կառուցապատողից, առանց բանկի և տոկոսի։ Հաշվարկը նախնական է և օֆերտա չէ։"],
"При подписании договора": ["On signing the contract", "Պայմանագիրը կնքելիս"],
"Равными платежами во время стройки": ["Equal payments during construction", "Հավասար վճարումներով շինարարության ընթացքում"],
"При сдаче дома": ["On handover", "Շենքը հանձնելիս"],
"Как проходит сделка": ["How the deal works", "Ինչպես է ընթանում գործարքը"],
"Договор с застройщиком": ["Contract with the developer", "Պայմանագիր կառուցապատողի հետ"],
"Нотариус": ["Notary", "Նոտար"],
"Регистрация в Комитете кадастра": ["Registration with the Cadastre Committee", "Գրանցում Կադաստրի կոմիտեում"],
"До договора запросите разрешение на строительство и документы на участок.": ["Before signing, ask for the construction permit and the land documents.", "Մինչև պայմանագիրը պահանջեք շինարարության թույլտվությունը և հողամասի փաստաթղթերը։"],
"Визуализации и планы проекта.": ["Renders and plans of the project.", "Նախագծի վիզուալիզացիաներ և հատակագծեր։"],
"Корпус HAY VIEW и двор, визуализация": ["HAY VIEW building and courtyard, render", "HAY VIEW մասնաշենքը և բակը, վիզուալիզացիա"],
"Два корпуса и озеленённый двор, визуализация": ["Two buildings and a green courtyard, render", "Երկու մասնաշենք և կանաչապատ բակ, վիզուալիզացիա"],
"Фрагменты фасада": ["Facade details", "Ճակատի հատվածներ"],
"Поэтажный план, корпус #": ["Floor plan, building #", "Հարկի հատակագիծ, մասնաշենք #"],
"Генплан участка": ["Site plan", "Տեղանքի գլխավոր հատակագիծ"],
"Планировка квартиры": ["Apartment floor plan", "Բնակարանի հատակագիծ"],
"Нажмите на планировку, чтобы увеличить. Подписи на плане на армянском.": ["Click the plan to enlarge. The labels on the plan are in Armenian.", "Սեղմեք հատակագծի վրա՝ մեծացնելու համար։ Հատակագծի գրառումները հայերեն են։"],
"Свободно таких": ["Available of this type", "Ազատ այս տեսակից"],
"Комплекс и площадь квартиры прикрепятся к заявке сами.": ["The complex and apartment area are attached to the request automatically.", "Համալիրը և բնակարանի մակերեսը կցվում են հայտին ինքնաբերաբար։"],
"HAY Develop — застройщик жилья премиум-класса в Ереване, в районе Арабкир.": ["HAY Develop is a premium residential developer in the Arabkir district of Yerevan.", "HAY Develop-ը Երևանի Արաբկիր վարչական շրջանի պրեմիում դասի բնակարանների կառուցապատող է։"],
"Сейчас компания строит жилой комплекс": ["The company is currently building the residential complex", "Ընկերությունն այժմ կառուցում է բնակելի համալիրը՝"],
"на улице Эмина #: два корпуса по # этажей, # квартир, фасады из натурального камня и собственный парк около # м². Сдача — I квартал # года.": ["at # Emin Street: two # floor buildings, # apartments, natural stone facades and a private park of about # m². Handover is in Q1 #.", "Էմինի # հասցեում. # հարկանի երկու մասնաշենք, # բնակարան, բնական քարից ճակատներ և մոտ # մ² սեփական այգի։ Հանձնումը՝ # թ. I եռամսյակ։"],
"Компания в цифрах": ["The company in figures", "Ընկերությունը թվերով"],
"Проектов в продаже": ["Projects on sale", "Վաճառվող նախագծեր"],
"Свободных квартир": ["Apartments available", "Ազատ բնակարաններ"],
"Цена за м²": ["Price per m²", "Մ²-ի գինը"],
"Связь с компанией": ["Reach the company", "Կապ ընկերության հետ"],
"О компании": [
"About us",
"Մեր մասին"
],
"САЙТ": [
"SITE",
"ԿԱՅՔ"
],
"К содержимому": [
"Skip to content",
"Անցնել բովանդակությանը"
],
"Главное меню": [
"Main menu",
"Գլխավոր մենյու"
],
"Квартиры": [
"Apartments",
"Բնակարաններ"
],
"Проекты": [
"Projects",
"Նախագծեր"
],
"Условия покупки": [
"Terms of purchase",
"Գնման պայմաններ"
],
"Контакты": [
"Contacts",
"Կապ"
],
"Оставить заявку": [
"Leave a request",
"Թողնել հայտ"
],
"Меню": [
"Menu",
"Մենյու"
],
"Здесь будет история компании, опыт работы и сданные объекты с настоящими фотографиями и адресами. Сведения пока не получены.": [
"The company history, experience and completed buildings with real photos and addresses will appear here. The information has not been received yet.",
"Այստեղ կլինեն ընկերության պատմությունը, աշխատանքային փորձը և հանձնված շենքերը՝ իրական լուսանկարներով և հասցեներով։ Տեղեկությունները դեռ ստացված չեն։"
],
"Документы": [
"Documents",
"Փաստաթղթեր"
],
"Разрешения и сертификаты появятся здесь после получения.": [
"Permits and certificates will appear here once received.",
"Թույլտվությունները և հավաստագրերը կհայտնվեն այստեղ ստանալուց հետո։"
],
"Подбор квартиры": [
"Find an apartment",
"Բնակարանի ընտրություն"
],
"Покупателю": [
"For buyers",
"Գնորդին"
],
"Вопросы и ответы": [
"Questions and answers",
"Հարցեր և պատասխաններ"
],
"Новости": [
"News",
"Նորություններ"
],
"Персональные данные": [
"Personal data",
"Անձնական տվյալներ"
],
"Отдел продаж": [
"Sales office",
"Վաճառքի բաժին"
],
"Ереван": [
"Yerevan",
"Երևան"
],
"© # САЙТ": [
"© # SITE",
"© # ԿԱՅՔ"
],
"Закрыть": [
"Close",
"Փակել"
],
"Ваше имя": [
"Your name",
"Ձեր անունը"
],
"Телефон с кодом страны": [
"Phone with country code",
"Հեռախոս՝ երկրի կոդով"
],
"Комментарий (необязательно)": [
"Comment (optional)",
"Մեկնաբանություն (ոչ պարտադիր)"
],
"Сайт": [
"Website",
"Կայք"
],
"Согласен на": [
"I agree to the",
"Համաձայն եմ"
],
"обработку персональных данных": [
"processing of personal data",
"անձնական տվյալների մշակմանը"
],
"Перезвоните мне": [
"Call me back",
"Զանգահարեք ինձ"
],
"Увеличенное изображение": [
"Enlarged image",
"Մեծացված պատկեր"
],
"Позвонить": [
"Call",
"Զանգահարել"
],
"Заявка": [
"Request",
"Հայտ"
],
"Квартира #": [
"Apartment #",
"Բնակարան #"
],
"Планировка квартиры № #": [
"Floor plan of apartment No. #",
"Բնակարան № #-ի հատակագիծը"
],
"Нажмите на планировку, чтобы увеличить. Это демонстрационная #D-планировка.": [
"Click the plan to enlarge. This is a demo #D floor plan.",
"Սեղմեք հատակագծին՝ մեծացնելու համար։ Սա ցուցադրական #D հատակագիծ է։"
],
"#-комнатная квартира, # м²": [
"#-room apartment, # m²",
"#-սենյականոց բնակարան, # մ²"
],
"Свободна": [
"Available",
"Ազատ է"
],
"# ֏ за м²": [
"# ֏ per m²",
"# ֏ / մ²"
],
"Комплекс": [
"Complex",
"Համալիր"
],
"Корпус": [
"Building",
"Մասնաշենք"
],
"Номер квартиры": [
"Apartment number",
"Բնակարանի համարը"
],
"Этаж": [
"Floor",
"Հարկ"
],
"Балкон / терраса": [
"Balcony / terrace",
"Պատշգամբ / տեռաս"
],
"Есть": [
"Yes",
"Կա"
],
"Нет": [
"No",
"Չկա"
],
"Срок сдачи": [
"Completion",
"Հանձնման ժամկետ"
],
"IV квартал #": [
"Q4 #",
"# թ. IV եռամսյակ"
],
"II квартал #": [
"Q2 #",
"# թ. II եռամսյակ"
],
"Задать вопрос по квартире": [
"Ask about this apartment",
"Հարց տալ բնակարանի մասին"
],
"Записаться на просмотр": [
"Book a viewing",
"Գրանցվել դիտման"
],
"Площади помещений": [
"Room areas",
"Սենյակների մակերեսները"
],
"Прихожая": [
"Hallway",
"Նախասրահ"
],
"# м²": [
"# m²",
"# մ²"
],
"Кухня-гостиная": [
"Kitchen-living room",
"Խոհանոց-հյուրասենյակ"
],
"Спальня #": [
"Bedroom #",
"Ննջասենյակ #"
],
"Спальня": [
"Bedroom",
"Ննջասենյակ"
],
"Санузел": [
"Bathroom",
"Սանհանգույց"
],
"Балкон": [
"Balcony",
"Պատշգամբ"
],
"Расчёт оплаты": [
"Payment calculation",
"Վճարման հաշվարկ"
],
"Способ оплаты": [
"Payment method",
"Վճարման եղանակ"
],
"Рассрочка": [
"Instalments",
"Ապառիկ"
],
"Ипотека": [
"Mortgage",
"Հիփոթեք"
],
"Полная оплата": [
"Full payment",
"Ամբողջական վճարում"
],
"Цена квартиры, ֏": [
"Apartment price, ֏",
"Բնակարանի գինը, ֏"
],
"Например, #": [
"For example, #",
"Օրինակ՝ #"
],
"Первый взнос, %": [
"Down payment, %",
"Կանխավճար, %"
],
"Срок рассрочки": [
"Instalment period",
"Ապառիկի ժամկետ"
],
"# мес.": [
"# months",
"# ամիս"
],
"Срок ипотеки, лет": [
"Mortgage term, years",
"Հիփոթեքի ժամկետ, տարի"
],
"Ставка, % годовых": [
"Rate, % per year",
"Տոկոսադրույք, % տարեկան"
],
"Укажите ставку банка": [
"Enter the bank rate",
"Նշեք բանկի տոկոսադրույքը"
],
"Схема платежей": [
"Payment scheme",
"Վճարումների սխեմա"
],
"Равные платежи": [
"Equal payments",
"Հավասար վճարումներ"
],
"Убывающие платежи": [
"Decreasing payments",
"Նվազող վճարումներ"
],
"Расчёт предварительный и не является офертой.": [
"The calculation is preliminary and is not an offer.",
"Հաշվարկը նախնական է և օֆերտա չէ։"
],
"Вопрос по этой квартире": [
"A question about this apartment",
"Հարց այս բնակարանի մասին"
],
"Комплекс и номер квартиры прикрепятся к заявке сами.": [
"The complex and apartment number are added to the request automatically.",
"Համալիրը և բնակարանի համարը ինքնաբերաբար կկցվեն հայտին։"
],
"Отправить вопрос": [
"Send question",
"Ուղարկել հարցը"
],
"Похожие свободные квартиры": [
"Similar available apartments",
"Նմանատիպ ազատ բնակարաններ"
],
"Планировка": [
"Floor plan",
"Հատակագիծ"
],
"# комн.": [
"# rooms",
"# սեն."
],
"#+ комн.": [
"#+ rooms",
"#+ սեն."
],
"этаж #": [
"floor #",
"# հարկ"
],
"Этаж #": [
"Floor #",
"Հարկ #"
],
"Корпус #": [
"Building #",
"Մասնաշենք #"
],
"Смотреть похожие": [
"See similar",
"Դիտել նմանները"
],
"Забронирована": [
"Reserved",
"Ամրագրված է"
],
"Бронь": [
"Reserved",
"Ամրագրված"
],
"Продана": [
"Sold",
"Վաճառված է"
],
"Сдан": [
"Completed",
"Հանձնված է"
],
"Фильтры": [
"Filters",
"Զտիչներ"
],
"Закрыть фильтры": [
"Close filters",
"Փակել զտիչները"
],
"Жилой комплекс": [
"Residential complex",
"Բնակելի համալիր"
],
"Комнат": [
"Rooms",
"Սենյակներ"
],
"Цена, ֏": [
"Price, ֏",
"Գին, ֏"
],
"Цена от": [
"Price from",
"Գին՝ սկսած"
],
"Цена до": [
"Price up to",
"Գին՝ մինչև"
],
"Площадь, м²": [
"Area, m²",
"Մակերես, մ²"
],
"Площадь от": [
"Area from",
"Մակերես՝ սկսած"
],
"Площадь до": [
"Area up to",
"Մակերես՝ մինչև"
],
"Ещё фильтры": [
"More filters",
"Այլ զտիչներ"
],
"Корпус (после выбора комплекса)": [
"Building (choose a complex first)",
"Մասնաշենք (նախ ընտրեք համալիրը)"
],
"Все корпуса": [
"All buildings",
"Բոլոր մասնաշենքերը"
],
"Этаж от": [
"Floor from",
"Հարկ՝ սկսած"
],
"Этаж до": [
"Floor up to",
"Հարկ՝ մինչև"
],
"Есть балкон или терраса": [
"With balcony or terrace",
"Պատշգամբով կամ տեռասով"
],
"Балкон или терраса": [
"Balcony or terrace",
"Պատշգամբ կամ տեռաս"
],
"Статус": [
"Status",
"Կարգավիճակ"
],
"Свободные": [
"Available",
"Ազատ"
],
"Забронированные": [
"Reserved",
"Ամրագրված"
],
"Проданные": [
"Sold",
"Վաճառված"
],
"Все": [
"All",
"Բոլորը"
],
"Сортировка": [
"Sorting",
"Դասավորում"
],
"Сначала дешёвые": [
"Cheapest first",
"Սկզբում էժանները"
],
"Сначала дорогие": [
"Most expensive first",
"Սկզբում թանկերը"
],
"Сначала большие": [
"Largest first",
"Սկզբում մեծերը"
],
"Сначала маленькие": [
"Smallest first",
"Սկզբում փոքրերը"
],
"Списком": [
"List view",
"Ցանկով"
],
"Сеткой": [
"Grid view",
"Ցանցով"
],
"Таких квартир сейчас нет": [
"There are no such apartments right now",
"Այդպիսի բնակարաններ այժմ չկան"
],
"Сбросить фильтры": [
"Reset filters",
"Զրոյացնել զտիչները"
],
"Сбросить всё": [
"Reset all",
"Զրոյացնել բոլորը"
],
"Запрос на подбор": [
"Request a selection",
"Հայտ ընտրության համար"
],
"Показать ещё": [
"Show more",
"Ցույց տալ ավելին"
],
"Запросить весь каталог": [
"Request the full catalogue",
"Պահանջել ամբողջ կատալոգը"
],
"Сроки, первый взнос и ограничения уточняйте в отделе продаж.": [
"Ask the sales office about terms, down payment and limits.",
"Ժամկետները, կանխավճարը և սահմանափակումները ճշտեք վաճառքի բաժնում։"
],
"Банки-партнёры и ставки уточняйте в отделе продаж. Расчёт ниже предварительный.": [
"Ask the sales office about partner banks and rates. The calculation below is preliminary.",
"Գործընկեր բանկերը և տոկոսադրույքները ճշտեք վաճառքի բաժնում։ Ստորև բերված հաշվարկը նախնական է։"
],
"Расчёт платежей": [
"Payment calculator",
"Վճարումների հաշվարկ"
],
"Порядок сделки": [
"How the deal works",
"Գործարքի ընթացքը"
],
"Шаги покупки и список документов подскажет отдел продаж.": [
"The sales office will explain the steps and the list of documents.",
"Գնման քայլերը և փաստաթղթերի ցանկը կհուշի վաճառքի բաժինը։"
],
"Покупка из-за рубежа": [
"Buying from abroad",
"Գնում արտերկրից"
],
"О дистанционной покупке и оформлении по доверенности спросите в отделе продаж.": [
"Ask the sales office about remote purchase and signing by power of attorney.",
"Հեռավար գնման և լիազորագրով ձևակերպման մասին հարցրեք վաճառքի բաժնում։"
],
"Телефон": [
"Phone",
"Հեռախոս"
],
"Адрес": [
"Address",
"Հասցե"
],
"Напишите нам": [
"Write to us",
"Գրեք մեզ"
],
"Отправить заявку": [
"Send request",
"Ուղարկել հայտը"
],
"Как купить квартиру?": [
"How do I buy an apartment?",
"Ինչպե՞ս գնել բնակարան"
],
"Ответ уточните по телефону или оставьте заявку.": [
"Please call us or leave a request for the answer.",
"Պատասխանը ճշտեք հեռախոսով կամ թողեք հայտ։"
],
"Какие документы нужны для покупки?": [
"What documents are needed to buy?",
"Ի՞նչ փաստաթղթեր են պետք գնելու համար"
],
"Можно ли купить в ипотеку?": [
"Can I buy with a mortgage?",
"Հնարավո՞ր է գնել հիփոթեքով"
],
"Есть ли рассрочка?": [
"Is there an instalment plan?",
"Կա՞ ապառիկ"
],
"Какой первоначальный взнос?": [
"What is the down payment?",
"Որքա՞ն է կանխավճարը"
],
"Можно ли забронировать квартиру?": [
"Can I reserve an apartment?",
"Հնարավո՞ր է ամրագրել բնակարան"
],
"Как проходит оформление сделки?": [
"How is the deal formalised?",
"Ինչպե՞ս է ձևակերպվում գործարքը"
],
"Когда можно получить ключи?": [
"When do I get the keys?",
"Ե՞րբ կարելի է ստանալ բանալիները"
],
"Можно ли посмотреть квартиру или стройку?": [
"Can I visit the apartment or the construction site?",
"Հնարավո՞ր է դիտել բնակարանը կամ շինհրապարակը"
],
"Какие коммуникации и удобства предусмотрены?": [
"What utilities and amenities are provided?",
"Ի՞նչ կոմունիկացիաներ և հարմարություններ են նախատեսված"
],
"К кому обратиться за информацией?": [
"Whom do I contact for information?",
"Ո՞ւմ դիմել տեղեկությունների համար"
],
"Квартиры в новостройках": [
"Apartments in new buildings",
"Բնակարաններ նորակառույցներում"
],
"Опыт в строительстве": [
"Construction experience",
"Շինարարության փորձ"
],
"более": [
"over",
"ավելի քան"
],
"# лет": [
"# years",
"# տարի"
],
"Рассрочка от застройщика": [
"Developer instalments",
"Ապառիկ կառուցապատողից"
],
"до": [
"up to",
"մինչև"
],
"# месяцев": [
"# months",
"# ամիս"
],
"Стройка на виду": [
"Construction in plain view",
"Շինարարությունը տեսանելի է"
],
"Фото с площадки с датой съёмки": [
"Dated photos from the site",
"Լուսանկարներ շինհրապարակից՝ ամսաթվով"
],
"Покажем квартиру": [
"We will show you the apartment",
"Ցույց կտանք բնակարանը"
],
"в удобный для вас день": [
"on a day that suits you",
"ձեզ հարմար օրը"
],
"Очистить фильтр": [
"Clear filter",
"Մաքրել զտիչը"
],
"Все комплексы": [
"All complexes",
"Բոլոր համալիրները"
],
"от": [
"from",
"սկսած"
],
"Цена от, ֏": [
"Price from, ֏",
"Գին՝ սկսած, ֏"
],
"Цена до, ֏": [
"Price up to, ֏",
"Գին՝ մինչև, ֏"
],
"Цена от, ползунок": [
"Price from, slider",
"Գին՝ սկսած, սահիչ"
],
"Цена до, ползунок": [
"Price up to, slider",
"Գին՝ մինչև, սահիչ"
],
"Площадь от, м²": [
"Area from, m²",
"Մակերես՝ սկսած, մ²"
],
"Площадь до, м²": [
"Area up to, m²",
"Մակերես՝ մինչև, մ²"
],
"Площадь от, ползунок": [
"Area from, slider",
"Մակերես՝ սկսած, սահիչ"
],
"Площадь до, ползунок": [
"Area up to, slider",
"Մակերես՝ մինչև, սահիչ"
],
"Этаж от, ползунок": [
"Floor from, slider",
"Հարկ՝ սկսած, սահիչ"
],
"Этаж до, ползунок": [
"Floor up to, slider",
"Հարկ՝ մինչև, սահիչ"
],
"Показать квартиры": [
"Show apartments",
"Ցույց տալ բնակարանները"
],
"Статус квартиры": [
"Apartment status",
"Բնակարանի կարգավիճակ"
],
"Свободных квартир: #": [
"Available apartments: #",
"Ազատ բնակարաններ՝ #"
],
"Забронированных квартир: #": [
"Reserved apartments: #",
"Ամրագրված բնակարաններ՝ #"
],
"Проданных квартир: #": [
"Sold apartments: #",
"Վաճառված բնակարաններ՝ #"
],
"Всего квартир: #": [
"Total apartments: #",
"Ընդամենը բնակարաններ՝ #"
],
"Найдено квартир: #": [
"Apartments found: #",
"Գտնված բնակարաններ՝ #"
],
"Ереван, Арабкир (демо-адрес)": [
"Yerevan, Arabkir (demo address)",
"Երևան, Արաբկիր (ցուցադրական հասցե)"
],
"Ереван, Канакер-Зейтун (демо-адрес)": [
"Yerevan, Kanaker-Zeytun (demo address)",
"Երևան, Քանաքեռ-Զեյթուն (ցուցադրական հասցե)"
],
"Ереван, Нор Норк (демо-адрес)": [
"Yerevan, Nor Nork (demo address)",
"Երևան, Նոր Նորք (ցուցադրական հասցե)"
],
"Арабкир": [
"Arabkir",
"Արաբկիր"
],
"Канакер-Зейтун": [
"Kanaker-Zeytun",
"Քանաքեռ-Զեյթուն"
],
"Нор Норк": [
"Nor Nork",
"Նոր Նորք"
],
"свободные от # ֏": [
"available from # ֏",
"ազատները՝ սկսած # ֏"
],
"от # ֏": [
"from # ֏",
"սկսած # ֏"
],
"свободно: #": [
"available: #",
"ազատ՝ #"
],
"найдено: #": [
"found: #",
"գտնվել է՝ #"
],
"Таких квартир сейчас нет. Измените условия или оставьте запрос, и менеджер подберёт вариант.": [
"There are no such apartments right now. Change the conditions or leave a request and a manager will find an option.",
"Այդպիսի բնակարաններ այժմ չկան։ Փոխեք պայմանները կամ թողեք հայտ, և մենեջերը կընտրի տարբերակ։"
],
"Измените условия или оставьте запрос, и менеджер подберёт вариант.": [
"Change the conditions or leave a request and a manager will find an option.",
"Փոխեք պայմանները կամ թողեք հայտ, և մենեջերը կընտրի տարբերակ։"
],
"Наши жилые комплексы": [
"Our residential complexes",
"Մեր բնակելի համալիրները"
],
"Все проекты": [
"All projects",
"Բոլոր նախագծերը"
],
"Строится": [
"Under construction",
"Կառուցվում է"
],
"Старт продаж": [
"Sales open",
"Վաճառքի մեկնարկ"
],
"Где мы строим": [
"Where we build",
"Որտեղ ենք կառուցում"
],
"Нажмите на фото на карте, чтобы открыть комплекс.": [
"Click a photo on the map to open the complex.",
"Սեղմեք քարտեզի լուսանկարին՝ համալիրը բացելու համար։"
],
"Карта загружается. Для неё нужен интернет.": [
"The map is loading. It needs an internet connection.",
"Քարտեզը բեռնվում է։ Դրա համար անհրաժեշտ է ինտերնետ։"
],
"Карта не загрузилась. Проверьте интернет и обновите страницу.": [
"The map did not load. Check your connection and refresh the page.",
"Քարտեզը չբեռնվեց։ Ստուգեք ինտերնետը և թարմացրեք էջը։"
],
"Открыть комплекс": [
"Open the complex",
"Բացել համալիրը"
],
"Посчитайте платёж": [
"Calculate your payment",
"Հաշվեք վճարումը"
],
"Рассрочка или ипотека: введите цену и взнос. Условия компании и банков уточняйте в отделе продаж.": [
"Instalments or mortgage: enter the price and down payment. Ask the sales office about the company's and banks' terms.",
"Ապառիկ կամ հիփոթեք՝ մուտքագրեք գինը և կանխավճարը։ Ընկերության և բանկերի պայմանները ճշտեք վաճառքի բաժնում։"
],
"Ход строительства": [
"Construction progress",
"Շինարարության ընթացքը"
],
"Фотографии с площадки с датой съёмки.": [
"Dated photos from the site.",
"Լուսանկարներ շինհրապարակից՝ ամսաթվով։"
],
"Демо-фото": [
"Demo photo",
"Ցուցադրական լուսանկար"
],
"# ноября #": [
"# November #",
"# նոյեմբերի # թ."
],
"# октября #": [
"# October #",
"# հոկտեմբերի # թ."
],
"# сентября #": [
"# September #",
"# սեպտեմբերի # թ."
],
"Стены и перекрытия (демо)": [
"Walls and floor slabs (demo)",
"Պատեր և ծածկեր (ցուցադրական)"
],
"Демо-запись: здесь будет описание выполненных работ.": [
"Demo entry: a description of completed work will appear here.",
"Ցուցադրական գրառում՝ այստեղ կլինի կատարված աշխատանքների նկարագրությունը։"
],
"Монолитные работы (демо)": [
"Concrete works (demo)",
"Մոնոլիտ աշխատանքներ (ցուցադրական)"
],
"Каркас корпуса # (демо)": [
"Frame of building # (demo)",
"# մասնաշենքի կարկասը (ցուցադրական)"
],
"Оставьте имя и телефон. Менеджер согласует день и время.": [
"Leave your name and phone. A manager will agree on the day and time.",
"Թողեք անունը և հեռախոսահամարը։ Մենեջերը կհամաձայնեցնի օրը և ժամը։"
],
"Записаться": [
"Sign up",
"Գրանցվել"
],
"Новостей пока нет.": [
"No news yet.",
"Նորություններ դեռ չկան։"
],
"Обработка персональных данных": [
"Processing of personal data",
"Անձնական տվյալների մշակում"
],
"Черновик. Текст политики должен подготовить юрист компании до публикации сайта.": [
"Draft. The company lawyer must prepare the policy text before the site is published.",
"Սևագիր։ Քաղաքականության տեքստը պետք է պատրաստի ընկերության իրավաբանը՝ մինչև կայքի հրապարակումը։"
],
"Разделы страницы": [
"Page sections",
"Էջի բաժինները"
],
"О проекте": [
"About the project",
"Նախագծի մասին"
],
"Этажи": [
"Floors",
"Հարկեր"
],
"Расположение": [
"Location",
"Տեղադիրք"
],
"Ход стройки": [
"Progress",
"Ընթացքը"
],
"Условия": [
"Terms",
"Պայմաններ"
],
"Галерея": [
"Gallery",
"Պատկերասրահ"
],
"Свободные квартиры: #": [
"Available apartments: #",
"Ազատ բնակարաններ՝ #"
],
"Это демонстрационный комплекс: название, адрес, характеристики и цены вымышлены.": [
"This is a demo complex: the name, address, specifications and prices are fictional.",
"Սա ցուցադրական համալիր է՝ անվանումը, հասցեն, բնութագրերը և գները հորինված են։"
],
"Корпусов": [
"Buildings",
"Մասնաշենքեր"
],
"Этажей": [
"Floors",
"Հարկեր"
],
"Квартир в базе": [
"Apartments listed",
"Բնակարաններ բազայում"
],
"Свободно": [
"Available",
"Ազատ"
],
"Дом и материалы": [
"Building and materials",
"Շենքը և նյութերը"
],
"Конструктив": [
"Structure",
"Կոնստրուկցիա"
],
"демо: монолитный каркас": [
"demo: monolithic frame",
"ցուցադրական՝ մոնոլիտ կարկաս"
],
"Стены": [
"Walls",
"Պատեր"
],
"демо: газобетонные блоки": [
"demo: aerated concrete blocks",
"ցուցադրական՝ գազաբետոնե բլոկներ"
],
"Окна": [
"Windows",
"Պատուհաններ"
],
"демо: двухкамерные": [
"demo: triple glazing",
"ցուցադրական՝ երկխցիկ ապակեփաթեթ"
],
"Удобства и благоустройство": [
"Amenities and landscaping",
"Հարմարություններ և բարեկարգում"
],
"Подземная парковка (демо)": [
"Underground parking (demo)",
"Ստորգետնյա ավտոկայանատեղի (ցուցադրական)"
],
"Гостевые места (демо)": [
"Guest parking (demo)",
"Հյուրերի կայանատեղիներ (ցուցադրական)"
],
"Лифты (демо)": [
"Lifts (demo)",
"Վերելակներ (ցուցադրական)"
],
"Детская площадка (демо)": [
"Playground (demo)",
"Մանկական խաղահրապարակ (ցուցադրական)"
],
"Зелёный двор (демо)": [
"Green courtyard (demo)",
"Կանաչ բակ (ցուցադրական)"
],
"Свободные квартиры": [
"Available apartments",
"Ազատ բնակարաններ"
],
"#-комн.: #": [
"#-room: #",
"#-սեն.՝ #"
],
"Квартиры по этажам": [
"Apartments by floor",
"Բնակարաններ ըստ հարկերի"
],
"Школа (демо)": [
"School (demo)",
"Դպրոց (ցուցադրական)"
],
"# м": [
"# m",
"# մ"
],
"Детский сад (демо)": [
"Kindergarten (demo)",
"Մանկապարտեզ (ցուցադրական)"
],
"Магазин (демо)": [
"Shop (demo)",
"Խանութ (ցուցադրական)"
],
"Остановка (демо)": [
"Bus stop (demo)",
"Կանգառ (ցուցադրական)"
],
"Аптека (демо)": [
"Pharmacy (demo)",
"Դեղատուն (ցուցադրական)"
],
"Условия рассрочки и ипотеки уточняйте в отделе продаж.": [
"Ask the sales office about instalment and mortgage terms.",
"Ապառիկի և հիփոթեքի պայմանները ճշտեք վաճառքի բաժնում։"
],
"Рассчитать платежи": [
"Calculate payments",
"Հաշվել վճարումները"
],
"Демонстрационные фото, это не объекты компании.": [
"Demo photos, these are not the company's buildings.",
"Ցուցադրական լուսանկարներ են, ընկերության օբյեկտները չեն։"
],
"Увеличить фото": [
"Enlarge photo",
"Մեծացնել լուսանկարը"
],
"Просмотр или каталог квартир": [
"Viewing or apartment catalogue",
"Դիտում կամ բնակարանների կատալոգ"
],
"Название комплекса прикрепится к заявке само.": [
"The complex name is added to the request automatically.",
"Համալիրի անվանումը ինքնաբերաբար կկցվի հայտին։"
],
"Жилые комплексы": [
"Residential complexes",
"Բնակելի համալիրներ"
],
"Проекты на карте": [
"Projects on the map",
"Նախագծերը քարտեզի վրա"
],
"Цена по запросу": [
"Price on request",
"Գինը՝ ըստ հարցման"
],
"Укажите имя.": [
"Enter your name.",
"Նշեք անունը։"
],
"Проверьте номер телефона: нужно не меньше # цифр.": [
"Check the phone number: at least # digits are needed.",
"Ստուգեք հեռախոսահամարը՝ պետք է առնվազն # թվանշան։"
],
"Отметьте согласие на обработку данных.": [
"Please agree to data processing.",
"Նշեք տվյալների մշակման համաձայնությունը։"
],
"Это HTML-версия сайта: заявки из неё не отправляются. Позвоните нам: #": [
"This is the HTML version of the site: requests are not sent from it. Call us: #",
"Սա կայքի HTML տարբերակն է՝ հայտերը դրանից չեն ուղարկվում։ Զանգահարեք մեզ՝ #"
],
"Нет подходящих квартир": [
"No matching apartments",
"Համապատասխան բնակարաններ չկան"
],
"Показать ещё #": [
"Show # more",
"Ցույց տալ ևս #"
],
"Введите цену квартиры": [
"Enter the apartment price",
"Մուտքագրեք բնակարանի գինը"
],
"Сумма к оплате": [
"Amount to pay",
"Վճարման ենթակա գումար"
],
"О скидке при полной оплате спросите в отделе продаж.": [
"Ask the sales office about a discount for full payment.",
"Ամբողջական վճարման զեղչի մասին հարցրեք վաճառքի բաժնում։"
],
"Первый взнос должен быть от # до # %": [
"The down payment must be from # to # %",
"Կանխավճարը պետք է լինի # – # %"
],
"Платёж в месяц, # мес.": [
"Monthly payment, # months",
"Ամսական վճար, # ամիս"
],
"Первый взнос: # ֏. Остаток: # ֏.": [
"Down payment: # ֏. Balance: # ֏.",
"Կանխավճար՝ # ֏։ Մնացորդ՝ # ֏։"
],
"Укажите срок от # до # лет": [
"Enter a term from # to # years",
"Նշեք ժամկետը՝ # – # տարի"
],
"Первый взнос: # ֏. Сумма кредита: # ֏.": [
"Down payment: # ֏. Loan amount: # ֏.",
"Կանխավճար՝ # ֏։ Վարկի գումար՝ # ֏։"
],
"Первый платёж (дальше меньше)": [
"First payment (then decreasing)",
"Առաջին վճարը (հետո նվազում է)"
],
"Платёж в месяц": [
"Monthly payment",
"Ամսական վճար"
],
"Кредит: # ֏. Проценты за весь срок: # ֏.": [
"Loan: # ֏. Interest over the whole term: # ֏.",
"Վարկ՝ # ֏։ Տոկոսներ ամբողջ ժամկետի համար՝ # ֏։"
],
"Месяц": [
"Month",
"Ամիս"
],
"Платёж, ֏": [
"Payment, ֏",
"Վճար, ֏"
],
"Остаток, ֏": [
"Balance, ֏",
"Մնացորդ, ֏"
],
"Платёж": [
"Payment",
"Վճար"
],
"Долг": [
"Principal",
"Պարտք"
],
"Проценты": [
"Interest",
"Տոկոս"
],
"Остаток": [
"Balance",
"Մնացորդ"
],
"от #": [
"from #",
"սկսած #"
],
"до #": [
"up to #",
"մինչև #"
]
};
  const LANGS = [['ru', 'RUS', 'Русский'], ['en', 'ENG', 'English'], ['hy', 'ARM', 'Հայերեն']];
  const store = { get: () => { try { return localStorage.getItem('lang'); } catch { return null; } }, set: (v) => { try { localStorage.setItem('lang', v); } catch { /* без памяти */ } } };
  const asked = new URLSearchParams(location.search).get('lang');
  const lang = LANGS.some((l) => l[0] === (asked || store.get())) ? asked || store.get() : 'ru';
  if (asked) store.set(lang);

  /* Кнопка в шапке: между телефоном и «Оставить заявку» */
  const box = document.createElement('div');
  box.className = 'lang';
  box.innerHTML = `<button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="Language">${LANGS.find((l) => l[0] === lang)[1]}</button><ul class="lang-menu" hidden>${LANGS.map(([code, short, name]) => `<li><button type="button" data-lang="${code}" title="${name}"${code === lang ? ' aria-current="true"' : ''}>${short}</button></li>`).join('')}</ul>`;
  const actions = document.querySelector('.top-actions');
  if (actions) actions.insertBefore(box, actions.querySelector('.btn'));
  const toggle = box.querySelector('.lang-btn'), menu = box.querySelector('.lang-menu');
  const open = (on) => { menu.hidden = !on; toggle.setAttribute('aria-expanded', on); };
  toggle.addEventListener('click', () => open(menu.hidden));
  menu.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (!b) return;
    store.set(b.dataset.lang);
    const url = new URL(location.href);
    // ?lang= в адресе работает и там, где браузер не даёт сохранять выбор
    url.searchParams.set('lang', b.dataset.lang);
    location.href = url.href;
  });
  document.addEventListener('click', (e) => { if (!box.contains(e.target)) open(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });

  if (lang === 'ru') return;
  document.documentElement.lang = lang;
  const col = lang === 'en' ? 0 : 1;
  const CYR = /[А-Яа-яЁё]/;
  const NUM = /\d+(?:[ ]\d{3})*(?:,\d+)?/g;
  const plural = /квартир(?:а|у|ы)?(?![а-яё])/;

  const fill = (tpl, nums) => { let i = 0; return tpl.replace(/#/g, () => nums[i++] ?? ''); };
  const num = (n) => (lang === 'en' ? n.replace(',', '.') : n).replace(/ /g, '\u00a0');

  /* Составные строки: название комплекса и номера меняются, шаблон — нет */
  const RULES = [
    [/^HAY VIEW, (\d+)-комнатная$/, (m) => [`HAY VIEW, ${m[1]}-room`, `HAY VIEW, ${m[1]} սենյականոց`]],
    [/^HAY VIEW, ([\d,]+) м²$/, (m) => [`HAY VIEW, ${m[1].replace(',', '.')} m²`, `HAY VIEW, ${m[1]} մ²`]],
    [/^(.+), корпус (\S+), № (\S+)$/, (m) => [`${m[1]}, building ${m[2]}, No. ${m[3]}`, `${m[1]}, մասնաշենք ${m[2]}, № ${m[3]}`]],
    [/^(.+), квартира (\S+)$/, (m) => [`${m[1]}, apartment ${m[2]}`, `${m[1]}, բնակարան ${m[2]}`]],
    [/^Квартира (\S+), (.+)$/, (m) => [`Apartment ${m[1]}, ${m[2]}`, `Բնակարան ${m[1]}, ${m[2]}`]],
    [/^О проекте (.+)$/, (m) => [`About ${m[1]}`, `${m[1]} նախագծի մասին`]],
    [/^Показать (\d+) квартир[уы]?$/, (m) => [`Show apartments: ${m[1]}`, `Ցույց տալ բնակարանները՝ ${m[1]}`]],
    [/^Найдено: (\d+) квартир[аы]?$/, (m) => [`Apartments found: ${m[1]}`, `Գտնված բնակարաններ՝ ${m[1]}`]],
    [/^Убрать условие: (.+)$/, (m) => [`Remove condition: ${one(m[1])}`, `Հեռացնել պայմանը՝ ${one(m[1])}`]],
    [/^Уберите условие на (.+): тогда подойдут (\d+) /, (m) => {
      const what = { комплекс: ['complex', 'համալիրի'], 'число комнат': ['number of rooms', 'սենյակների թվի'], цену: ['price', 'գնի'], площадь: ['area', 'մակերեսի'], этаж: ['floor', 'հարկի'], корпус: ['building', 'մասնաշենքի'], балкон: ['balcony', 'պատշգամբի'] }[m[1]] || [m[1], m[1]];
      return [`Remove the ${what[0]} condition and ${m[2]} apartments will match.`, `Հանեք ${what[1]} պայմանը, և կհամապատասխանեն ${m[2]} բնակարաններ։`];
    }],
  ];

  function one(text) {
    if (!CYR.test(text)) return text;
    const nums = (text.match(NUM) || []).map(num);
    const key = text.replace(NUM, '#');
    if (DICT[key]) return fill(DICT[key][col], nums);
    for (const sep of [' · ', ' — ']) {
      if (text.includes(sep)) return text.split(sep).map(one).join(sep);
    }
    for (const [re, make] of RULES) {
      const m = text.match(re);
      if (m) return make(m)[col];
    }
    if (text.startsWith('· ')) return '· ' + one(text.slice(2));
    if (text.endsWith(' ·')) return one(text.slice(0, -2)) + ' ·';
    return text;
  }

  const translate = (raw) => {
    if (!CYR.test(raw)) return raw;
    const text = raw.replace(/\s+/g, ' ').trim();
    const out = one(text);
    return out === text ? raw : raw.match(/^\s*/)[0] + out + raw.match(/\s*$/)[0];
  };

  const ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  const visit = (node) => {
    if (node.nodeType === 3) {
      if (node.parentNode?.closest?.('script, style, .lang')) return;
      const next = translate(node.nodeValue);
      if (next !== node.nodeValue) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== 1 || node.matches('script, style, .lang')) return;
    for (const a of ATTRS) {
      const v = node.getAttribute(a);
      if (v) { const next = translate(v); if (next !== v) node.setAttribute(a, next); }
    }
    node.childNodes.forEach(visit);
  };

  document.title = translate(document.title);
  visit(document.body);
  // всё, что скрипт сайта дорисовывает позже (фильтр, калькулятор, карта), переводим сразу
  new MutationObserver((list) => list.forEach((m) => {
    if (m.type === 'childList') m.addedNodes.forEach(visit);
    else visit(m.target);
  })).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
})();
