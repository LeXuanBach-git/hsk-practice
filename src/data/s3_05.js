window.EXS=window.EXS||{3:[],4:[]};
EXS[3].push({
L:[
{t:'Phần 1',d:'Nghe một đoạn ngắn, xác định câu cho sẵn đúng hay sai.',items:[
{t:'mc',tf:1,say:'我买了明天早上八点的火车票，从上海到杭州，只要一个小时。',q:'他坐火车去杭州。',opts:['Đúng','Sai'],a:0,vi:'Tôi mua vé tàu 8 giờ sáng mai, từ Thượng Hải đến Hàng Châu chỉ mất một tiếng. → Anh ấy đi tàu hỏa đến Hàng Châu.',why:'Đoạn nghe nói đã mua “火车票” đi Hàng Châu nên câu cho sẵn là Đúng.'},
{t:'mc',tf:1,say:'飞机原来是下午三点起飞，因为下大雨，要晚两个小时。',q:'飞机三点起飞。',opts:['Đúng','Sai'],a:1,vi:'Máy bay vốn cất cánh lúc 3 giờ chiều, vì mưa to nên phải muộn hai tiếng. → Máy bay cất cánh lúc 3 giờ.',why:'Vì mưa nên “晚两个小时”, tức khoảng 5 giờ mới cất cánh. “三点” chỉ là giờ ban đầu nên câu này Sai.'},
{t:'mc',tf:1,say:'我家离公司很远，所以我每天坐地铁，不开车。',q:'他开车去公司。',opts:['Đúng','Sai'],a:1,vi:'Nhà tôi cách công ty rất xa, nên mỗi ngày tôi đi tàu điện ngầm, không lái xe. → Anh ấy lái xe đến công ty.',why:'Đoạn nghe nói “坐地铁，不开车”, trái với câu cho sẵn nên là Sai.'},
{t:'mc',tf:1,say:'这次去云南旅游，我们一共玩儿了五天，大家都很高兴。',q:'他们玩儿了五天。',opts:['Đúng','Sai'],a:0,vi:'Chuyến du lịch Vân Nam lần này, chúng tôi chơi tổng cộng năm ngày, ai cũng rất vui. → Họ chơi năm ngày.',why:'“一共玩儿了五天” khớp với câu cho sẵn nên là Đúng.'},
{t:'mc',tf:1,say:'我的护照找不到了，我明天得去警察局问问。',q:'他的护照已经找到了。',opts:['Đúng','Sai'],a:1,vi:'Hộ chiếu của tôi không thấy đâu, ngày mai tôi phải đến đồn cảnh sát hỏi thử. → Hộ chiếu của anh ấy đã tìm thấy.',why:'“找不到了” nghĩa là chưa tìm thấy, vì vậy phải đi hỏi cảnh sát. Câu cho sẵn Sai.'},
{t:'mc',tf:1,say:'这家酒店离地铁站很近，房间干净，价格也不贵。',q:'这家酒店离地铁站很近。',opts:['Đúng','Sai'],a:0,vi:'Khách sạn này rất gần ga tàu điện ngầm, phòng sạch, giá cũng không đắt. → Khách sạn này rất gần ga tàu điện ngầm.',why:'Câu đầu của đoạn nghe nói “离地铁站很近” nên là Đúng.'},
{t:'mc',tf:1,say:'小李不会骑自行车，所以每天走路去学校。',q:'小李骑自行车去学校。',opts:['Đúng','Sai'],a:1,vi:'Tiểu Lý không biết đi xe đạp nên mỗi ngày đi bộ đến trường. → Tiểu Lý đạp xe đến trường.',why:'“不会骑自行车” và “走路去学校” cho thấy cậu ấy đi bộ, nên câu cho sẵn Sai.'},
{t:'mc',tf:1,say:'今天是周末，路上的车特别多，我们走了一个半小时才到。',q:'路上车很多。',opts:['Đúng','Sai'],a:0,vi:'Hôm nay là cuối tuần, trên đường xe rất đông, chúng tôi đi một tiếng rưỡi mới tới. → Trên đường có rất nhiều xe.',why:'“车特别多” cho biết xe rất đông nên câu cho sẵn Đúng.'},
{t:'mc',tf:1,say:'我妹妹第一次坐飞机，有点儿紧张，不过看到云以后就高兴了。',q:'妹妹以前常常坐飞机。',opts:['Đúng','Sai'],a:1,vi:'Em gái tôi lần đầu đi máy bay, hơi hồi hộp, nhưng thấy mây rồi thì vui lên. → Trước đây em gái thường đi máy bay.',why:'“第一次坐飞机” là lần đầu tiên, trái với “常常坐” nên là Sai.'},
{t:'mc',tf:1,say:'我喜欢吃面条，所以到了西安，先去饭馆吃了一碗。',q:'他到西安以后先去吃面条。',opts:['Đúng','Sai'],a:0,vi:'Tôi thích ăn mì nên khi đến Tây An, tôi đến quán ăn trước để ăn một bát. → Đến Tây An anh ấy đi ăn mì trước.',why:'“到了西安，先去饭馆吃了一碗” (面条) khớp với câu cho sẵn nên là Đúng.'}
]},
{t:'Phần 2',d:'Nghe đoạn hội thoại ngắn, chọn đáp án đúng.',items:[
{t:'mc',say:'男：请问，去机场的公共汽车在哪儿坐？\n女：就在前面的路口，坐三百号车。',q:'去机场坐几号车？',opts:['三号','三十号','三百号'],a:2,vi:'Nam: Xin hỏi, xe buýt đi sân bay đi ở đâu? Nữ: Ngay ở ngã tư phía trước, đi xe số 300. → Đi sân bay đi xe số mấy?',why:'Người nữ nói “三百号车”. Số 3 và 30 là các số gây nhiễu.'},
{t:'mc',say:'女：您好，我想买两张去北京的火车票。\n男：今天的卖完了，明天上午有。',q:'女的能买到什么时候的票？',opts:['今天上午','明天上午','明天晚上'],a:1,vi:'Nữ: Xin chào, tôi muốn mua hai vé tàu đi Bắc Kinh. Nam: Vé hôm nay bán hết rồi, sáng mai có. → Người nữ mua được vé khi nào?',why:'“今天的卖完了” nên loại hôm nay; có vé “明天上午”. Không nhắc đến buổi tối.'},
{t:'mc',say:'男：你是怎么来公司的？\n女：我今天打车来的，因为我起晚了。',q:'女的怎么来公司的？',opts:['打车','坐地铁','骑自行车'],a:0,vi:'Nam: Bạn đến công ty bằng cách nào? Nữ: Hôm nay tôi đi taxi, vì tôi dậy muộn. → Người nữ đến công ty bằng gì?',why:'Cô ấy nói “打车来的” (đi taxi). Tàu điện ngầm và xe đạp không được nhắc.'},
{t:'mc',say:'女：这次旅游你想去哪儿？\n男：我想去海边，那儿夏天很凉快。',q:'男的为什么想去海边？',opts:['东西便宜','夏天凉快','朋友在那儿'],a:1,vi:'Nữ: Chuyến du lịch này bạn muốn đi đâu? Nam: Tôi muốn ra biển, ở đó mùa hè rất mát. → Vì sao người nam muốn ra biển?',why:'Lý do được nói thẳng: “夏天很凉快”. Không nói về giá cả hay bạn bè.'},
{t:'mc',say:'男：你的行李这么多，都带了什么？\n女：主要是衣服，还有两本书。',q:'女的行李里有什么？',opts:['衣服和书','水果和牛奶','电脑和手机'],a:0,vi:'Nam: Hành lý của bạn nhiều thế, mang gì vậy? Nữ: Chủ yếu là quần áo, còn có hai cuốn sách. → Trong hành lý của người nữ có gì?',why:'Cô ấy nói “衣服，还有两本书”. Các đáp án còn lại không được nhắc đến.'},
{t:'mc',say:'男：我们的飞机晚上九点起飞，要提前两个小时到机场。\n女：那我们七点就得到。',q:'他们几点到机场？',opts:['七点','九点','十一点'],a:0,vi:'Nam: Máy bay của chúng ta 9 giờ tối cất cánh, phải đến sân bay sớm hai tiếng. Nữ: Vậy 7 giờ chúng ta phải có mặt. → Mấy giờ họ đến sân bay?',why:'9 giờ trừ 2 tiếng là 7 giờ, và người nữ cũng nói “七点就得到”. 9 giờ là giờ bay.'},
{t:'mc',say:'男：这条路怎么这么堵？\n女：前面出事故了，我们换一条路走吧。',q:'他们打算怎么办？',opts:['等一等','换一条路','下车走路'],a:1,vi:'Nam: Sao đường này kẹt vậy? Nữ: Phía trước có tai nạn, chúng ta đổi đường khác đi. → Họ định làm gì?',why:'Đề nghị của người nữ là “换一条路走”. Không ai nói chờ hay xuống xe đi bộ.'},
{t:'mc',say:'女：你在中国住得习惯吗？\n男：习惯，就是有点儿想家。',q:'男的觉得怎么样？',opts:['不习惯','一点儿也不想家','习惯，但有点儿想家'],a:2,vi:'Nữ: Bạn sống ở Trung Quốc có quen không? Nam: Quen, chỉ là hơi nhớ nhà. → Người nam cảm thấy thế nào?',why:'“习惯” và “有点儿想家” đều được nói ra. Đáp án A và B đều trái với lời anh ấy.'},
{t:'mc',say:'女：你的手机怎么了？\n男：没电了，你有充电器吗？借我用一下。',q:'男的想借什么？',opts:['手机','充电器','电脑'],a:1,vi:'Nữ: Điện thoại của bạn sao vậy? Nam: Hết pin rồi, bạn có sạc không? Cho tôi mượn dùng một chút. → Người nam muốn mượn gì?',why:'Anh ấy hỏi “有充电器吗？借我用一下”. Điện thoại là đồ của anh ấy, không phải món mượn.'},
{t:'mc',say:'男：下一站是人民广场吧？\n女：不是，还有两站。',q:'现在离人民广场还有几站？',opts:['一站','三站','两站'],a:2,vi:'Nam: Trạm kế tiếp là Quảng trường Nhân Dân phải không? Nữ: Không phải, còn hai trạm nữa. → Còn mấy trạm nữa đến Quảng trường Nhân Dân?',why:'Người nữ nói “还有两站”. “下一站” là điều người nam đoán sai.'}
]},
{t:'Phần 3',d:'Nghe hội thoại hoặc đoạn văn dài hơn, chọn đáp án đúng.',items:[
{t:'mc',say:'男：你好，我订了一间房，姓王。\n女：王先生，您订的是两天的大床房，对吗？\n男：对，我后天早上退房。',q:'男的要住几天？',opts:['一天','两天','三天'],a:1,vi:'Nam: Xin chào, tôi đã đặt một phòng, họ Vương. Nữ: Ông Vương, ông đặt phòng giường đôi hai ngày, đúng không? Nam: Đúng, sáng ngày kia tôi trả phòng. → Người nam ở mấy ngày?',why:'Nhân viên xác nhận “两天的大床房” và người nam đồng ý “对”.'},
{t:'mc',say:'女：小张，你去过上海吗？\n男：去过两次，第一次是去玩儿，第二次是去工作。\n女：那你觉得上海怎么样？\n男：人很多，不过地铁很方便。',q:'男的觉得上海什么好？',opts:['地铁方便','东西便宜','天气好'],a:0,vi:'Nữ: Tiểu Trương, bạn đã đến Thượng Hải chưa? Nam: Đi hai lần, lần đầu đi chơi, lần hai đi làm. Nữ: Vậy bạn thấy Thượng Hải thế nào? Nam: Người đông, nhưng tàu điện ngầm rất tiện. → Người nam thấy Thượng Hải tốt ở điểm nào?',why:'Sau “不过” là ưu điểm: “地铁很方便”. “人很多” là nhược điểm; giá cả và thời tiết không được nhắc.'},
{t:'mc',say:'男：我们坐几点的火车？\n女：十点十分的，现在才九点，不用着急。\n男：可是去车站要四十分钟，我们得马上出发。',q:'男的为什么要马上出发？',opts:['他们还没买票','火车要开了','去车站要四十分钟'],a:2,vi:'Nam: Chúng ta đi chuyến tàu mấy giờ? Nữ: 10 giờ 10, bây giờ mới 9 giờ, không cần vội. Nam: Nhưng đi đến ga mất 40 phút, chúng ta phải đi ngay. → Vì sao người nam muốn đi ngay?',why:'Lý do anh ấy nói là “去车站要四十分钟”. Tàu chưa sắp chạy (mới 9 giờ) và không nhắc chuyện chưa mua vé.'},
{t:'mc',say:'我们这次去海南旅游，第一天坐了三个小时的飞机，到酒店已经是晚上了。第二天我们去海边玩儿，还吃了很多新鲜的水果。第三天下雨了，我们只好在酒店休息。',q:'第三天他们为什么在酒店休息？',opts:['生病了','下雨了','酒店很漂亮'],a:1,vi:'Chuyến du lịch Hải Nam lần này, ngày đầu chúng tôi đi máy bay ba tiếng, đến khách sạn thì đã tối. Ngày thứ hai ra biển chơi, còn ăn nhiều trái cây tươi. Ngày thứ ba trời mưa, chúng tôi đành nghỉ ở khách sạn. → Vì sao ngày thứ ba họ ở khách sạn nghỉ?',why:'“第三天下雨了，我们只好在酒店休息” nêu rõ lý do là mưa. Không ai bị bệnh.'},
{t:'mc',say:'很多人去旅游喜欢买礼物，但是我觉得拍照片更有意思。每到一个地方，我都会拍很多照片，回家以后给朋友们看。',q:'他去旅游的时候喜欢做什么？',opts:['拍照片','买礼物','写日记'],a:0,vi:'Nhiều người đi du lịch thích mua quà, nhưng tôi thấy chụp ảnh thú vị hơn. Mỗi nơi đến tôi đều chụp rất nhiều ảnh, về nhà cho bạn bè xem. → Khi đi du lịch anh ấy thích làm gì?',why:'Từ khóa “拍照片更有意思”. “买礼物” là việc của nhiều người khác, anh ấy không thích bằng.'},
{t:'mc',say:'女：喂，你到机场了吗？\n男：我到了，可是我找不到你，你在哪个门？\n女：我在三号门，你往右边走，看到咖啡店就到了。',q:'女的在哪儿？',opts:['一号门','咖啡店里','三号门'],a:2,vi:'Nữ: A lô, bạn đến sân bay chưa? Nam: Tôi đến rồi nhưng không thấy bạn, bạn ở cửa nào? Nữ: Tôi ở cửa số 3, bạn đi sang phải, thấy quán cà phê là tới. → Người nữ ở đâu?',why:'Cô ấy nói “我在三号门”. Quán cà phê chỉ là mốc để tìm đường.'},
{t:'mc',say:'男：你周末想不想去爬山？\n女：我想去，可是我的腿还有点儿疼。\n男：那我们去公园走走吧，那儿不太累。\n女：好，就这样。',q:'他们最后打算做什么？',opts:['在家休息','爬山','去公园走走'],a:2,vi:'Nam: Cuối tuần bạn có muốn đi leo núi không? Nữ: Tôi muốn, nhưng chân tôi còn hơi đau. Nam: Vậy mình đi dạo công viên, ở đó không mệt lắm. Nữ: Được, vậy nhé. → Cuối cùng họ định làm gì?',why:'Vì chân đau nên đổi sang “去公园走走” và người nữ đồng ý. Leo núi là kế hoạch ban đầu đã bị bỏ.'},
{t:'mc',say:'小红的爸爸是出租车司机，每天很早就出门。小红说，长大以后她也想开车，带着爸爸妈妈去很多地方玩儿。',q:'小红长大以后想做什么？',opts:['当老师','开车带父母旅游','去国外工作'],a:1,vi:'Bố của Tiểu Hồng là tài xế taxi, mỗi ngày ra khỏi nhà rất sớm. Tiểu Hồng nói lớn lên cô bé cũng muốn lái xe, đưa bố mẹ đi chơi nhiều nơi. → Lớn lên Tiểu Hồng muốn làm gì?',why:'Cô bé nói “也想开车，带着爸爸妈妈去很多地方玩儿”. Không nhắc đến nghề giáo viên hay ra nước ngoài.'},
{t:'mc',say:'女：先生，这是菜单。\n男：谢谢，有什么好吃的？\n女：我们的鱼很有名，很多外国客人都喜欢。\n男：好，那来一条鱼，再来一碗米饭。',q:'男的点了什么？',opts:['一条鱼和米饭','面条','鸡肉'],a:0,vi:'Nữ: Thưa ông, đây là thực đơn. Nam: Cảm ơn, có món nào ngon? Nữ: Món cá của chúng tôi rất nổi tiếng, nhiều khách nước ngoài thích. Nam: Được, vậy cho một con cá và một bát cơm. → Người nam gọi món gì?',why:'Anh ấy nói “来一条鱼，再来一碗米饭”. Mì và thịt gà không được gọi.'},
{t:'mc',say:'各位乘客请注意，开往北京的高铁马上就要开了，请还没上车的乘客快点儿上车。请大家不要把行李放在门口，谢谢。',q:'这段话最可能在哪儿听到？',opts:['高铁站','飞机上','公园里'],a:0,vi:'Quý hành khách chú ý, chuyến tàu cao tốc đi Bắc Kinh sắp chạy, mời hành khách chưa lên tàu nhanh lên tàu. Xin đừng để hành lý ở cửa, cảm ơn. → Đoạn này có khả năng nghe được ở đâu?',why:'Từ khóa “开往北京的高铁” và “快点儿上车” cho thấy đây là thông báo ở ga tàu cao tốc, không phải trên máy bay.'}
]}
],
R:[
{t:'Phần 1',d:'Chọn từ thích hợp điền vào chỗ trống.',items:[
{t:'mc',q:'从这儿（　）机场要一个小时。',opts:['给','到','对'],a:1,vi:'Từ đây đến sân bay mất một tiếng.',why:'“从…到…” chỉ điểm đầu và điểm cuối. “给” và “对” không đi với “从” trong cấu trúc này.'},
{t:'mc',q:'这次旅行我（　）了很多漂亮的照片。',opts:['拍','做','打'],a:0,vi:'Chuyến đi lần này tôi đã chụp rất nhiều ảnh đẹp.',why:'“拍照片” là cách nói chụp ảnh. “做照片” và “打照片” không dùng.'},
{t:'mc',q:'坐地铁（　）打车便宜多了。',opts:['跟','把','比'],a:2,vi:'Đi tàu điện ngầm rẻ hơn đi taxi nhiều.',why:'Câu so sánh “A 比 B + tính từ + 多了”. “把” là câu chữ “把”, “跟” cần “一样” đi kèm.'},
{t:'mc',q:'火车票太贵了，（　）我们坐汽车去吧。',opts:['所以','虽然','不但'],a:0,vi:'Vé tàu đắt quá, nên chúng ta đi ô tô đi.',why:'Vế trước là nguyên nhân, vế sau là kết quả nên dùng “所以”. “虽然” và “不但” không phù hợp.'},
{t:'mc',q:'请把行李放（　）车后面。',opts:['给','在','比'],a:1,vi:'Làm ơn để hành lý ở phía sau xe.',why:'“放在 + nơi chốn” là cấu trúc chỉ vị trí đặt vật. “给” và “比” không đi với “放” như vậy.'},
{t:'mc',q:'他开车开得太快了，我有点儿（　）。',opts:['从来','一边','害怕'],a:2,vi:'Anh ấy lái xe nhanh quá, tôi hơi sợ.',why:'“有点儿 + trạng thái cảm xúc” nên chọn “害怕” (sợ). “从来” và “一边” là phó từ, không đứng sau “有点儿”.'},
{t:'mc',q:'他一边开车，一边（　）手机，这样很危险。',opts:['看','洗','关'],a:0,vi:'Anh ấy vừa lái xe vừa xem điện thoại, như vậy rất nguy hiểm.',why:'“看手机” là hành động gây nguy hiểm khi lái xe. “洗” và “关” không hợp ngữ cảnh.'},
{t:'mc',q:'这个城市夏天很热，（　）很多人去北方旅游。',opts:['可是','所以','如果'],a:1,vi:'Mùa hè thành phố này rất nóng, vì vậy nhiều người đi du lịch phương Bắc.',why:'Vế sau là kết quả của vế trước nên dùng “所以”. “可是” chỉ chuyển ý, “如果” chỉ giả thiết.'},
{t:'mc',q:'（　）你想去哪儿，我们都可以去。',opts:['不管','虽然','除了'],a:0,vi:'Dù bạn muốn đi đâu, chúng ta đều có thể đi.',why:'“不管…都…” nghĩa là dù thế nào cũng. “虽然” cần “但是”, “除了” cần “还/也”.'},
{t:'mc',q:'车票我已经买好了，你不用再（　）了。',opts:['卖','送','买'],a:2,vi:'Vé xe tôi đã mua xong rồi, bạn không cần mua nữa.',why:'“已经买好了” nên phần sau là “不用再买了”. “卖” (bán) và “送” (tặng) không hợp nghĩa.'}
]},
{t:'Phần 2',d:'Chọn câu trả lời hợp lý nhất cho câu cho sẵn.',items:[
{t:'mc',q:'请问，这路公共汽车去动物园吗？',opts:['去，坐五站就到。','动物很可爱。','我昨天坐过了。'],a:0,vi:'Xin hỏi, tuyến xe buýt này có đi sở thú không? → Có, đi năm trạm là tới.',why:'Câu hỏi “去…吗” cần trả lời có hoặc không rồi bổ sung thông tin đi lại.'},
{t:'mc',q:'你是怎么来北京的？',opts:['我下个月来。','我坐高铁来的。','我是学生。'],a:1,vi:'Bạn đến Bắc Kinh bằng cách nào? → Tôi đi tàu cao tốc đến.',why:'“怎么来” hỏi phương tiện, nên đáp “坐高铁来的”. Hai câu còn lại trả lời câu hỏi khác.'},
{t:'mc',q:'真抱歉，路上堵车，我又迟到了。',opts:['不客气，再见。','谢谢你的帮助。','没关系，快进来吧。'],a:2,vi:'Thật xin lỗi, đường kẹt xe, tôi lại đến muộn rồi. → Không sao, vào nhanh đi.',why:'Đáp lại lời xin lỗi dùng “没关系”. “不客气” là đáp lời cảm ơn.'},
{t:'mc',q:'你这次旅行玩儿得开心吗？',opts:['非常开心，风景特别美。','我买了一张票。','我的行李很重。'],a:0,vi:'Chuyến đi lần này bạn chơi có vui không? → Rất vui, phong cảnh đặc biệt đẹp.',why:'“玩儿得开心吗” hỏi cảm nhận, đáp án A trả lời đúng trọng tâm.'},
{t:'mc',q:'你打算几号出发？',opts:['我已经回来了。','下个月五号。','我坐了三个小时。'],a:1,vi:'Bạn dự định ngày mấy khởi hành? → Ngày mùng 5 tháng sau.',why:'“几号” hỏi ngày, nên đáp bằng ngày tháng. “打算” là việc chưa xảy ra, nên A sai thì.'},
{t:'mc',q:'这儿可以停车吗？',opts:['不可以，前面有个停车场。','我的车是白色的。','你开得真好。'],a:0,vi:'Ở đây có thể đỗ xe không? → Không được, phía trước có bãi đỗ xe.',why:'Câu hỏi xin phép cần trả lời được hay không, A trả lời và còn chỉ chỗ khác.'},
{t:'mc',q:'你的手机号码是多少？',opts:['我很喜欢手机。','我手机在桌子上。','我的号码是一三八，零零一二，五六七八。'],a:2,vi:'Số điện thoại của bạn là bao nhiêu? → Số của tôi là 138, 0012, 5678.',why:'“多少” hỏi con số nên đáp bằng dãy số. Hai câu còn lại không đưa ra con số.'},
{t:'mc',q:'太热了，我想喝点儿冰水。',opts:['天气不太冷。','好，我去给你拿。','我不是医生。'],a:1,vi:'Nóng quá, tôi muốn uống chút nước đá. → Được, tôi đi lấy cho bạn.',why:'Người nói bày tỏ mong muốn nên đáp lại bằng việc giúp đỡ. Hai câu kia không liên quan.'},
{t:'mc',q:'你知道火车站在哪儿吗？',opts:['火车很快。','我昨天坐火车了。','我也不太清楚，我们问问警察吧。'],a:2,vi:'Bạn có biết ga tàu ở đâu không? → Tôi cũng không rõ lắm, mình hỏi cảnh sát thử.',why:'Câu hỏi “在哪儿” hỏi vị trí; C trả lời là không biết và đề xuất cách giải quyết.'},
{t:'mc',q:'这个箱子太重了，我拿不动。',opts:['我来帮你拿吧。','我不想拿你。','箱子是红色的。'],a:0,vi:'Cái vali này nặng quá, tôi xách không nổi. → Để tôi giúp bạn xách.',why:'Người nói đang gặp khó khăn nên đáp lại bằng lời đề nghị giúp. B sai nghĩa, C không liên quan.'}
]},
{t:'Phần 3',d:'Đọc đoạn văn, chọn đáp án đúng.',items:[
{t:'mc',ctx:'上个月我和朋友去了西安。我们坐高铁去，只用了四个小时，比坐火车快多了。在西安，我们参观了很多有名的地方，还吃了好吃的面条。最让我高兴的是，当地人都很热情，我们问路的时候，大家都愿意帮忙。',q:'他们怎么去西安的？',opts:['坐飞机','坐高铁','开车'],a:1,vi:'Tháng trước tôi và bạn đi Tây An. Chúng tôi đi tàu cao tốc, chỉ mất bốn tiếng, nhanh hơn đi tàu thường nhiều. Ở Tây An, chúng tôi tham quan nhiều nơi nổi tiếng, còn ăn mì ngon. Điều khiến tôi vui nhất là người địa phương rất nhiệt tình, khi hỏi đường ai cũng sẵn lòng giúp. → Họ đến Tây An bằng cách nào?',why:'Câu thứ hai nói “我们坐高铁去”.'},
{t:'mc',ctx:'上个月我和朋友去了西安。我们坐高铁去，只用了四个小时，比坐火车快多了。在西安，我们参观了很多有名的地方，还吃了好吃的面条。最让我高兴的是，当地人都很热情，我们问路的时候，大家都愿意帮忙。',q:'最让他高兴的是什么？',opts:['当地人很热情','面条很便宜','天气很好'],a:0,vi:'→ Điều khiến anh ấy vui nhất là gì?',why:'“最让我高兴的是，当地人都很热情”. Bài không nói giá mì hay thời tiết.'},
{t:'mc',ctx:'上个月我和朋友去了西安。我们坐高铁去，只用了四个小时，比坐火车快多了。在西安，我们参观了很多有名的地方，还吃了好吃的面条。最让我高兴的是，当地人都很热情，我们问路的时候，大家都愿意帮忙。',q:'高铁和火车比起来怎么样？',opts:['一样快','更慢','更快'],a:2,vi:'→ So với tàu thường, tàu cao tốc thế nào?',why:'“比坐火车快多了” nghĩa là nhanh hơn nhiều.'},
{t:'mc',ctx:'李明住在北京，他以前每天开车上班，可是路上常常堵车，有时候要一个半小时。后来他买了一辆自行车，现在骑车只要三十分钟，还能锻炼身体。他说，以后天气好的时候，他都会骑车去公司。',q:'李明以前为什么不喜欢开车上班？',opts:['车太贵','公司太远','常常堵车'],a:2,vi:'Lý Minh sống ở Bắc Kinh, trước đây mỗi ngày anh lái xe đi làm, nhưng trên đường thường kẹt xe, có khi mất một tiếng rưỡi. Sau đó anh mua một chiếc xe đạp, giờ đạp xe chỉ mất 30 phút, còn rèn luyện được sức khỏe. Anh nói sau này những hôm thời tiết đẹp anh đều sẽ đạp xe đến công ty. → Vì sao trước đây Lý Minh không thích lái xe đi làm?',why:'Bài nói “路上常常堵车”. Không có chi tiết về giá xe hay khoảng cách.'},
{t:'mc',ctx:'李明住在北京，他以前每天开车上班，可是路上常常堵车，有时候要一个半小时。后来他买了一辆自行车，现在骑车只要三十分钟，还能锻炼身体。他说，以后天气好的时候，他都会骑车去公司。',q:'现在他骑车上班要多长时间？',opts:['三十分钟','一个半小时','一个小时'],a:0,vi:'→ Bây giờ anh đạp xe đi làm mất bao lâu?',why:'“现在骑车只要三十分钟”. Một tiếng rưỡi là thời gian lái xe lúc kẹt.'},
{t:'mc',ctx:'李明住在北京，他以前每天开车上班，可是路上常常堵车，有时候要一个半小时。后来他买了一辆自行车，现在骑车只要三十分钟，还能锻炼身体。他说，以后天气好的时候，他都会骑车去公司。',q:'他什么时候骑车去公司？',opts:['每天','天气好的时候','下雨的时候'],a:1,vi:'→ Khi nào anh đạp xe đến công ty?',why:'Câu cuối: “天气好的时候，他都会骑车去公司”. Không phải ngày nào cũng đi.'},
{t:'mc',ctx:'去国外旅行以前，最好先学几句简单的话，比如“你好”“谢谢”“多少钱”。这样，买东西或者问路的时候就方便多了。我去日本以前学了两个星期，虽然说得不好，但是别人都很高兴。',q:'去国外旅行以前，最好做什么？',opts:['先买很多东西','先学几句简单的话','先找一个朋友'],a:1,vi:'Trước khi đi du lịch nước ngoài, tốt nhất nên học vài câu đơn giản như “xin chào”, “cảm ơn”, “bao nhiêu tiền”. Như vậy khi mua đồ hoặc hỏi đường sẽ tiện hơn nhiều. Trước khi đi Nhật tôi học hai tuần, tuy nói không giỏi nhưng ai cũng rất vui. → Trước khi đi nước ngoài nên làm gì?',why:'Câu đầu: “最好先学几句简单的话”.'},
{t:'mc',ctx:'去国外旅行以前，最好先学几句简单的话，比如“你好”“谢谢”“多少钱”。这样，买东西或者问路的时候就方便多了。我去日本以前学了两个星期，虽然说得不好，但是别人都很高兴。',q:'他去日本以前学了多长时间？',opts:['两个月','两年','两个星期'],a:2,vi:'→ Trước khi đi Nhật anh học bao lâu?',why:'“学了两个星期” là hai tuần.'},
{t:'mc',ctx:'今天我要去机场接朋友。他坐的飞机下午四点到，可是现在才下午两点，我就出发了，因为我家离机场很远，坐地铁要一个半小时，我怕路上有问题。',q:'朋友的飞机几点到？',opts:['两点','四点','六点'],a:1,vi:'Hôm nay tôi phải ra sân bay đón bạn. Máy bay bạn đi 4 giờ chiều đến, nhưng bây giờ mới 2 giờ chiều tôi đã xuất phát, vì nhà tôi cách sân bay rất xa, đi tàu điện ngầm mất một tiếng rưỡi, tôi sợ dọc đường có vấn đề. → Máy bay của bạn mấy giờ đến?',why:'“飞机下午四点到”. Hai giờ là giờ hiện tại.'},
{t:'mc',ctx:'今天我要去机场接朋友。他坐的飞机下午四点到，可是现在才下午两点，我就出发了，因为我家离机场很远，坐地铁要一个半小时，我怕路上有问题。',q:'他为什么这么早出发？',opts:['家离机场很远，怕路上有问题','想先去买东西','朋友让他早点儿去'],a:0,vi:'→ Vì sao anh xuất phát sớm như vậy?',why:'Lý do sau “因为”: nhà xa sân bay và sợ dọc đường có vấn đề. Hai đáp án còn lại bài không nhắc.'}
]}
],
W:[
{t:'Phần 1',d:'Sắp xếp các từ cho sẵn thành câu hoàn chỉnh.',items:[
{t:'order',words:['我们','坐','去','飞机','上海','打算'],a:['我们打算坐飞机去上海。'],vi:'Chúng tôi định đi máy bay đến Thượng Hải.',why:'“打算” đứng trước cụm động từ. Câu liên động: 坐飞机 (phương tiện) + 去上海 (đích đến).'},
{t:'order',words:['这辆车','比','那辆','快','多了'],a:['这辆车比那辆快多了。'],vi:'Chiếc xe này nhanh hơn chiếc kia nhiều.',why:'Câu so sánh: A + 比 + B + tính từ + 多了. “多了” đứng cuối để chỉ mức chênh lệch lớn.'},
{t:'order',words:['请','你','护照','把','拿出来'],a:['请你把护照拿出来。'],vi:'Xin bạn lấy hộ chiếu ra.',why:'Câu chữ “把”: 请你 + 把 + tân ngữ + động từ kèm bổ ngữ. “拿出来” đứng cuối.'},
{t:'order',words:['火车','就要','开','了','马上'],a:['火车马上就要开了。'],vi:'Tàu sắp chạy ngay rồi.',why:'Cấu trúc “就要…了” chỉ sắp xảy ra; “马上” đứng trước “就要”.'},
{t:'order',words:['这个酒店','离','地铁站','很近'],a:['这个酒店离地铁站很近。'],vi:'Khách sạn này rất gần ga tàu điện ngầm.',why:'Cấu trúc “A 离 B + tính từ” chỉ khoảng cách. “很近” đứng cuối câu.'}
]},
{t:'Phần 2',d:'Dựa vào pinyin, viết chữ Hán còn thiếu.',items:[
{t:'fill',q:'我想买一张去北京的火车{}（piào）。',a:'票',vi:'Tôi muốn mua một vé tàu đi Bắc Kinh.',why:'“火车票” (huǒchēpiào) là vé tàu. Chữ “票” có bộ 示 ở phía dưới.'},
{t:'fill',q:'请问，去机场怎么{}（zǒu）？',a:'走',vi:'Xin hỏi, đi sân bay đi thế nào?',why:'“怎么走” là cách hỏi đường. Chữ “走” là bộ 走, nghĩa là đi bộ, đi.'},
{t:'fill',q:'这次旅游我们玩儿得很{}（kāi）心。',a:'开',vi:'Chuyến du lịch lần này chúng tôi chơi rất vui.',why:'“开心” (kāixīn) nghĩa là vui vẻ. Chữ “开” gồm 4 nét, khác với “关”.'},
{t:'fill',q:'路上车太多，我们迟{}（dào）了。',a:'到',vi:'Trên đường xe quá đông, chúng tôi đến muộn.',why:'“迟到” (chídào) là đến muộn. Chữ “到” có bộ 刂 bên phải.'},
{t:'fill',q:'周末我们一起去{}（lǚ）游吧。',a:'旅',vi:'Cuối tuần chúng ta cùng đi du lịch nhé.',why:'“旅游” (lǚyóu) là du lịch. Chữ “旅” có bộ 方 bên trái.'}
]}
],
S:[
{t:'Phần 1',d:'Nghe và lặp lại câu.',items:[
{t:'speak',kind:'repeat',say:'请问，去火车站要坐几号线？',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'请问，去火车站要坐几号线？',keys:[],vi:'Xin hỏi, đi ga tàu phải đi tuyến số mấy?',why:'Câu hỏi, lên giọng ở cuối. Đọc rõ “几号线”.'},
{t:'speak',kind:'repeat',say:'我们坐出租车去机场，大概四十分钟。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'我们坐出租车去机场，大概四十分钟。',keys:[],vi:'Chúng tôi đi taxi ra sân bay, khoảng bốn mươi phút.',why:'Chú ý phân biệt “四” và “十” khi đọc “四十”.'},
{t:'speak',kind:'repeat',say:'因为下雨，飞机晚点了一个小时。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'因为下雨，飞机晚点了一个小时。',keys:[],vi:'Vì trời mưa nên máy bay trễ một tiếng.',why:'Nghỉ hơi ngắn sau dấu phẩy, đọc rõ “晚点”.'},
{t:'speak',kind:'repeat',say:'这次旅行，我给家人带了很多礼物。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'这次旅行，我给家人带了很多礼物。',keys:[],vi:'Chuyến đi này, tôi mang về nhiều quà cho gia đình.',why:'Đọc rõ “旅行” và “礼物”, giữ nhịp đều.'},
{t:'speak',kind:'repeat',say:'前面路口往右拐，就是我住的酒店。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'前面路口往右拐，就是我住的酒店。',keys:[],vi:'Phía trước đến ngã tư rẽ phải là khách sạn tôi ở.',why:'Đọc rõ “往右拐” khi chỉ đường, chú ý “酒店”.'}
]},
{t:'Phần 2',d:'Nghe câu hỏi và trả lời ngắn.',items:[
{t:'speak',kind:'answer',say:'你喜欢坐火车还是坐飞机？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我喜欢坐火车，因为可以看风景。',keys:['喜欢','火车','飞机'],vi:'Bạn thích đi tàu hỏa hay đi máy bay?',why:'Câu hỏi lựa chọn “A还是B”: chọn một và nêu lý do ngắn với “因为”.'},
{t:'speak',kind:'answer',say:'你每天怎么去学校或者公司？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我每天骑自行车去公司，大概二十分钟。',keys:['骑','坐','去'],vi:'Mỗi ngày bạn đến trường hoặc công ty bằng gì?',why:'Dùng cấu trúc phương tiện: 坐/骑 + phương tiện + 去 + nơi chốn.'},
{t:'speak',kind:'answer',say:'你去过哪些城市旅游？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我去过北京和上海，我还想去成都。',keys:['去过','城市','想'],vi:'Bạn đã đi du lịch những thành phố nào?',why:'Dùng “去过” kèm tên thành phố; có thể thêm kế hoạch với “还想去”.'},
{t:'speak',kind:'answer',say:'旅游的时候，你喜欢住酒店还是住朋友家？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我喜欢住酒店，因为更方便。',keys:['住','酒店','朋友'],vi:'Khi đi du lịch, bạn thích ở khách sạn hay nhà bạn?',why:'Chọn một phương án rồi dùng “因为” để giải thích.'},
{t:'speak',kind:'answer',say:'你家附近有地铁站吗？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'有，走路五分钟就到。',keys:['有','地铁站','分钟'],vi:'Gần nhà bạn có ga tàu điện ngầm không?',why:'Trả lời có hoặc không rồi nêu khoảng cách bằng thời gian đi bộ.'}
]},
{t:'Phần 3',d:'Trả lời câu hỏi mở về chủ đề quen thuộc (câu hỏi hiện trên màn hình).',items:[
{t:'speak',kind:'open',say:'请介绍一次你难忘的旅行。',show:'请介绍一次你难忘的旅行。',q:'Nói khoảng 2-3 câu.',model:'去年我和家人去了海边。我们玩儿了四天，天气很好，还吃了很多新鲜的海鲜。我觉得很难忘。',keys:['去年','玩儿','天气','难忘'],vi:'Hãy kể về một chuyến đi khó quên của bạn.',why:'Nêu thời gian, nơi đi, hoạt động rồi cảm nhận.'},
{t:'speak',kind:'open',say:'你觉得开车和坐公共汽车，哪个更方便？为什么？',show:'你觉得开车和坐公共汽车，哪个更方便？为什么？',q:'Nói khoảng 2-3 câu, có nêu lý do.',model:'我觉得坐公共汽车更方便，因为不用找停车的地方，也比较便宜。',keys:['觉得','更','因为','方便'],vi:'Bạn thấy lái xe hay đi xe buýt tiện hơn? Vì sao?',why:'Chọn một phương án rồi dùng “因为” kèm 1-2 lý do.'},
{t:'speak',kind:'open',say:'如果有一个星期的假期，你想去哪儿旅游？',show:'如果有一个星期的假期，你想去哪儿旅游？',q:'Nói khoảng 2-3 câu.',model:'如果有一个星期的假期，我想去日本。我喜欢那里的城市，也想吃日本菜。',keys:['想去','如果','喜欢'],vi:'Nếu có một tuần nghỉ, bạn muốn đi du lịch đâu?',why:'Nêu địa điểm bằng “想去” và lý do vì sao muốn đi.'},
{t:'speak',kind:'open',say:'请说说你所在城市的交通怎么样。',show:'请说说你所在城市的交通怎么样。',q:'Nói khoảng 2-3 câu.',model:'我们城市的交通不太方便，早上和晚上常常堵车。不过现在有地铁了，比以前好多了。',keys:['交通','堵车','地铁','比'],vi:'Hãy nói giao thông ở thành phố bạn sống thế nào.',why:'Nêu nhận xét chung, vấn đề và điểm cải thiện, dùng “比” để so sánh.'},
{t:'speak',kind:'open',say:'请说说你最好的朋友。',show:'请说说你最好的朋友。',q:'Nói khoảng 2-3 câu.',model:'我最好的朋友叫小明。他很热情，我们常常一起打篮球，周末也一起看电影。',keys:['朋友','叫','常常','喜欢'],vi:'Hãy nói về người bạn thân nhất của bạn.',why:'Giới thiệu tên, tính cách và việc hai người thường làm cùng nhau.'}
]}
]});
