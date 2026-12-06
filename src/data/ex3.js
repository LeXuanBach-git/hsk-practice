window.EXD=window.EXD||{};
EXD[3]={
L:[
{t:'Phần 1',d:'Nghe một đoạn ngắn, xác định câu cho sẵn đúng hay sai.',items:[
{t:'mc',tf:1,say:'我昨天买了一件新衬衫，是蓝色的，很便宜。',q:'他买了一件很贵的衬衫。',opts:['Đúng','Sai'],a:1,vi:'Hôm qua tôi mua một chiếc áo sơ mi mới, màu xanh, rất rẻ. → Anh ấy mua một chiếc áo rất đắt.',why:'Đoạn nghe nói “很便宜” (rất rẻ), còn câu cho sẵn nói “很贵” (rất đắt) nên là Sai.'},
{t:'mc',tf:1,say:'今天天气很好，我们打算下午去公园玩儿。',q:'他们下午要去公园。',opts:['Đúng','Sai'],a:0,vi:'Hôm nay thời tiết rất đẹp, chúng tôi định chiều đi công viên chơi. → Buổi chiều họ sẽ đi công viên.',why:'“打算下午去公园” khớp hoàn toàn với câu cho sẵn nên là Đúng.'},
{t:'mc',tf:1,say:'我妈妈做的鱼特别好吃，可是我不太会做。',q:'他会做鱼。',opts:['Đúng','Sai'],a:1,vi:'Món cá mẹ tôi nấu đặc biệt ngon, nhưng tôi không biết nấu lắm. → Anh ấy biết nấu cá.',why:'“我不太会做” nghĩa là không rành nấu, trái với câu cho sẵn nên là Sai.'},
{t:'mc',tf:1,say:'会议原来是九点开始，现在改到十点了。',q:'会议现在十点开始。',opts:['Đúng','Sai'],a:0,vi:'Cuộc họp vốn bắt đầu lúc 9 giờ, giờ đổi sang 10 giờ. → Bây giờ cuộc họp bắt đầu lúc 10 giờ.',why:'“原来…现在改到十点” cho biết giờ mới là 10 giờ nên là Đúng.'},
{t:'mc',tf:1,say:'我哥哥在银行工作，他每天坐地铁上班。',q:'哥哥开车上班。',opts:['Đúng','Sai'],a:1,vi:'Anh trai tôi làm ở ngân hàng, mỗi ngày anh đi tàu điện ngầm đi làm. → Anh trai lái xe đi làm.',why:'Đoạn nghe nói “坐地铁” (đi tàu điện ngầm), không phải “开车” nên là Sai.'},
{t:'mc',tf:1,say:'我的手机找不到了，后来在沙发上找到了。',q:'手机最后找到了。',opts:['Đúng','Sai'],a:0,vi:'Điện thoại của tôi không thấy đâu, sau đó tìm thấy trên ghế sofa. → Cuối cùng đã tìm thấy điện thoại.',why:'“后来在沙发上找到了” cho biết đã tìm thấy nên là Đúng.'},
{t:'mc',tf:1,say:'小王感冒了，医生让他多喝水，多休息。',q:'医生让小王多运动。',opts:['Đúng','Sai'],a:1,vi:'Tiểu Vương bị cảm, bác sĩ bảo anh ấy uống nhiều nước, nghỉ ngơi nhiều. → Bác sĩ bảo Tiểu Vương vận động nhiều.',why:'Bác sĩ dặn “多喝水，多休息”, không nhắc đến “运动” nên là Sai.'},
{t:'mc',tf:1,say:'从我家到学校很近，走路十分钟就到了。',q:'他走路去学校。',opts:['Đúng','Sai'],a:0,vi:'Từ nhà tôi đến trường rất gần, đi bộ mười phút là tới. → Anh ấy đi bộ đến trường.',why:'“走路十分钟就到了” nghĩa là đi bộ đến nơi nên là Đúng.'},
{t:'mc',tf:1,say:'这个周末我要去北京出差，下个星期二才能回来。',q:'他周末去北京旅游。',opts:['Đúng','Sai'],a:1,vi:'Cuối tuần này tôi đi Bắc Kinh công tác, thứ Ba tuần sau mới về. → Cuối tuần anh ấy đi Bắc Kinh du lịch.',why:'Đoạn nghe là “出差” (đi công tác), không phải “旅游” (du lịch) nên là Sai.'},
{t:'mc',tf:1,say:'我最喜欢春天，因为花开了，天气也不冷不热。',q:'他喜欢春天的天气。',opts:['Đúng','Sai'],a:0,vi:'Tôi thích nhất mùa xuân, vì hoa nở và thời tiết không lạnh không nóng. → Anh ấy thích thời tiết mùa xuân.',why:'Anh ấy thích xuân vì “天气也不冷不热”, nên câu cho sẵn là Đúng.'}
]},
{t:'Phần 2',d:'Nghe đoạn hội thoại ngắn, chọn đáp án đúng.',items:[
{t:'mc',say:'男：你的电脑怎么了？\n女：突然打不开了，我想找人修一修。',q:'女的想做什么？',opts:['买新电脑','找人修电脑','借别人的电脑'],a:1,vi:'Nam: Máy tính của bạn sao vậy? Nữ: Đột nhiên không mở được, tôi muốn tìm người sửa. → Người nữ muốn làm gì?',why:'“找人修一修” là tìm người sửa. Không có chi tiết mua mới hay mượn máy.'},
{t:'mc',say:'女：你看见我的眼镜了吗？\n男：在桌子上，书的旁边。',q:'眼镜在哪儿？',opts:['桌子上','包里','床上'],a:0,vi:'Nữ: Bạn thấy kính của tôi không? Nam: Ở trên bàn, cạnh quyển sách. → Kính ở đâu?',why:'Người nam nói “在桌子上”. Túi và giường không được nhắc đến.'},
{t:'mc',say:'男：周末去爬山怎么样？\n女：听说周六下雨，我们周日去吧。',q:'他们什么时候去爬山？',opts:['周五','周六','周日'],a:2,vi:'Nam: Cuối tuần đi leo núi thì sao? Nữ: Nghe nói thứ Bảy mưa, mình đi Chủ nhật nhé. → Khi nào họ đi leo núi?',why:'Thứ Bảy mưa nên đổi sang “周日” (Chủ nhật). Đây là bẫy: thứ Bảy được nhắc nhưng bị loại.'},
{t:'mc',say:'女：这件衬衫多少钱？\n男：原来三百，现在打八折。',q:'衬衫现在多少钱？',opts:['二百四十块','三百块','八十块'],a:0,vi:'Nữ: Cái áo này bao nhiêu? Nam: Trước là 300, giờ giảm 20%. → Áo giờ bao nhiêu tiền?',why:'“打八折” là còn 80% giá: 300 × 0,8 = 240. 300 là giá cũ, 80 là sai cách tính.'},
{t:'mc',say:'男：你每天几点起床？\n女：我六点起床，然后跑步半个小时。',q:'女的起床以后先做什么？',opts:['吃早饭','跑步','看书'],a:1,vi:'Nam: Mỗi ngày bạn mấy giờ dậy? Nữ: Tôi dậy lúc 6 giờ, rồi chạy bộ nửa tiếng. → Sau khi dậy người nữ làm gì trước?',why:'Từ nối “然后” cho biết thứ tự: dậy rồi “跑步”. Ăn sáng và đọc sách không được nhắc đến.'},
{t:'mc',say:'女：你想喝点儿什么？茶还是咖啡？\n男：我晚上喝咖啡睡不着，来杯茶吧。',q:'男的要什么？',opts:['茶','咖啡','水'],a:0,vi:'Nữ: Bạn muốn uống gì? Trà hay cà phê? Nam: Tối uống cà phê tôi không ngủ được, cho tôi một tách trà. → Người nam chọn gì?',why:'Anh ấy nói uống cà phê sẽ mất ngủ nên chọn “茶”.'},
{t:'mc',say:'男：喂，你到哪儿了？\n女：我还在路上，堵车了，大概再等十分钟。',q:'女的为什么晚了？',opts:['生病了','堵车了','忘记了'],a:1,vi:'Nam: A lô, bạn tới đâu rồi? Nữ: Tôi còn trên đường, bị kẹt xe, chắc đợi thêm mười phút. → Vì sao người nữ đến muộn?',why:'Lý do được nói thẳng: “堵车了” (kẹt xe).'},
{t:'mc',say:'女：你的生日是几月几号？\n男：十月二十号，你呢？\n女：我比你早一个月，九月二十号。',q:'女的生日是哪天？',opts:['十月二十号','九月二十号','十一月二十号'],a:1,vi:'Nữ: Sinh nhật bạn ngày mấy tháng mấy? Nam: 20 tháng 10, còn bạn? Nữ: Tôi sớm hơn bạn một tháng, 20 tháng 9. → Sinh nhật người nữ là ngày nào?',why:'Người nữ nói rõ “九月二十号”. 10/20 là sinh nhật của người nam.'},
{t:'mc',say:'男：你学汉语多长时间了？\n女：快两年了，我觉得写汉字最难。',q:'女的觉得什么最难？',opts:['说汉语','听汉语','写汉字'],a:2,vi:'Nam: Bạn học tiếng Trung được bao lâu rồi? Nữ: Gần hai năm, tôi thấy viết chữ Hán khó nhất. → Người nữ thấy gì khó nhất?',why:'Từ khóa “写汉字最难”. Nói và nghe không được nhắc đến.'},
{t:'mc',say:'女：明天的会议你参加吗？\n男：我明天要去机场接朋友，不能参加。',q:'男的明天要做什么？',opts:['开会','去机场接朋友','去上班'],a:1,vi:'Nữ: Cuộc họp ngày mai bạn có tham gia không? Nam: Mai tôi phải ra sân bay đón bạn, không tham gia được. → Ngày mai người nam làm gì?',why:'Anh ấy “不能参加” họp vì phải “去机场接朋友”.'}
]},
{t:'Phần 3',d:'Nghe hội thoại hoặc đoạn văn dài hơn, chọn đáp án đúng.',items:[
{t:'mc',say:'男：小李，你怎么还在办公室？\n女：经理突然让我准备明天的材料，大概还要一个小时。\n男：那我先走了。',q:'女的为什么还没回家？',opts:['生病了','在准备材料','在等朋友'],a:1,vi:'Nam: Tiểu Lý, sao bạn còn ở văn phòng? Nữ: Giám đốc đột nhiên bảo tôi chuẩn bị tài liệu cho ngày mai, chắc còn một tiếng nữa. Nam: Vậy tôi đi trước. → Vì sao người nữ chưa về nhà?',why:'Lý do là “准备明天的材料”. Không có nhắc đến bệnh hay đợi bạn.'},
{t:'mc',say:'女：你上个周末去哪儿玩儿了？\n男：我去海边了，天气特别好，我还游泳了。\n女：真羡慕你，我周末一直在家洗衣服、打扫房间。',q:'女的周末做了什么？',opts:['去海边','游泳','打扫房间'],a:2,vi:'Nữ: Cuối tuần trước bạn đi chơi đâu? Nam: Tôi ra biển, thời tiết rất đẹp, tôi còn đi bơi. Nữ: Thật ghen tị, cuối tuần tôi ở nhà giặt đồ, dọn phòng. → Cuối tuần người nữ làm gì?',why:'Hỏi về người nữ: cô ấy ở nhà “洗衣服、打扫房间”. Đi biển và bơi là việc của người nam.'},
{t:'mc',say:'我有一个好朋友叫小明，他很聪明，也很爱帮助别人。上个星期我生病了，他每天都来看我，还给我带了很多水果。',q:'小明上个星期做了什么？',opts:['送我一部手机','每天来看我','带我去旅游'],a:1,vi:'Tôi có người bạn tốt tên Tiểu Minh, cậu ấy rất thông minh, hay giúp đỡ người khác. Tuần trước tôi bị ốm, cậu ấy ngày nào cũng đến thăm, còn mang nhiều trái cây. → Tuần trước Tiểu Minh làm gì?',why:'“每天都来看我” khớp với đáp án B. Điện thoại và du lịch không được nhắc đến.'},
{t:'mc',say:'男：请问，附近有银行吗？\n女：有，你一直往前走，到第二个路口往右拐，就在超市的旁边。\n男：谢谢。',q:'银行在哪儿？',opts:['超市旁边','学校旁边','医院旁边'],a:0,vi:'Nam: Xin hỏi gần đây có ngân hàng không? Nữ: Có, bạn đi thẳng, đến ngã tư thứ hai rẽ phải, ở cạnh siêu thị. → Ngân hàng ở đâu?',why:'Câu cuối chỉ vị trí: “就在超市的旁边”.'},
{t:'mc',say:'女：这个周末你有什么打算？\n男：本来想去爬山，可是我儿子发烧了，我得带他去医院。',q:'男的周末要做什么？',opts:['爬山','带儿子去医院','在家休息'],a:1,vi:'Nữ: Cuối tuần này bạn định làm gì? Nam: Vốn định đi leo núi, nhưng con trai tôi bị sốt, tôi phải đưa nó đi bệnh viện. → Cuối tuần người nam làm gì?',why:'“本来” chỉ kế hoạch ban đầu (leo núi) đã bị hủy. Việc thật sự là “带他去医院”.'},
{t:'mc',say:'我家有四口人，爸爸、妈妈、姐姐和我。爸爸是老师，妈妈是医生，姐姐还在上大学。',q:'谁是医生？',opts:['爸爸','妈妈','姐姐'],a:1,vi:'Nhà tôi có bốn người: bố, mẹ, chị gái và tôi. Bố là giáo viên, mẹ là bác sĩ, chị còn đang học đại học. → Ai là bác sĩ?',why:'“妈妈是医生”. Bố là giáo viên, chị là sinh viên.'},
{t:'mc',say:'男：你怎么不吃了？\n女：我已经吃饱了，晚上不想吃太多。',q:'女的为什么不吃了？',opts:['不好吃','吃饱了','没有时间'],a:1,vi:'Nam: Sao bạn không ăn nữa? Nữ: Tôi no rồi, buổi tối không muốn ăn quá nhiều. → Vì sao người nữ không ăn nữa?',why:'“我已经吃饱了” là lý do trực tiếp. Không có chi tiết món dở hay thiếu thời gian.'},
{t:'mc',say:'女：喂，我是小张。我今天感冒了，头疼，不能去上班了，请你跟经理说一下。\n男：好的，你好好休息，多喝水。',q:'小张今天为什么不能上班？',opts:['要出差','感冒了','堵车了'],a:1,vi:'Nữ: A lô, tôi là Tiểu Trương. Hôm nay tôi bị cảm, đau đầu, không đi làm được, nhờ bạn báo với giám đốc. Nam: Được, bạn nghỉ ngơi cho tốt, uống nhiều nước. → Vì sao hôm nay Tiểu Trương không đi làm được?',why:'Cô ấy nói “我今天感冒了，头疼”. Công tác và kẹt xe không được nhắc đến.'},
{t:'mc',say:'现在是下午四点，我们的火车五点半出发，从家到火车站坐地铁要四十分钟，所以我们得马上出门。',q:'他们为什么得马上出门？',opts:['天气不好','火车快开了','要去买东西'],a:1,vi:'Bây giờ là 4 giờ chiều, tàu của chúng tôi 5 giờ rưỡi khởi hành, từ nhà đến ga đi tàu điện ngầm mất 40 phút, nên chúng tôi phải ra khỏi nhà ngay. → Vì sao họ phải đi ngay?',why:'Còn 90 phút trước giờ tàu, đi mất 40 phút nên phải đi sớm để kịp tàu. Đáp án B nêu đúng nguyên nhân.'},
{t:'mc',say:'男：你买的这个蛋糕真好看！\n女：是我自己做的，我昨天学了一下午。\n男：太好了，你真聪明。',q:'蛋糕是怎么来的？',opts:['商店买的','女的自己做的','朋友送的'],a:1,vi:'Nam: Cái bánh bạn mua đẹp quá! Nữ: Là tôi tự làm, hôm qua tôi học cả buổi chiều. Nam: Tuyệt quá, bạn thật thông minh. → Cái bánh từ đâu mà có?',why:'Người nam tưởng là mua, nhưng người nữ đính chính “是我自己做的”.'}
]}
],
R:[
{t:'Phần 1',d:'Chọn từ thích hợp điền vào chỗ trống.',items:[
{t:'mc',q:'他（　）会说英语，还会说日语。',opts:['不但','虽然','如果'],a:0,vi:'Anh ấy không những biết nói tiếng Anh, mà còn biết nói tiếng Nhật.',why:'“不但…还…” là cặp tăng tiến. “虽然” cần “但是”, “如果” cần “就”.'},
{t:'mc',q:'这件衣服太大了，你（　）一件小的吧。',opts:['换','洗','问'],a:0,vi:'Cái áo này to quá, bạn đổi một cái nhỏ hơn đi.',why:'“换一件小的” là đổi cái khác. “洗” (giặt) và “问” (hỏi) không hợp nghĩa.'},
{t:'mc',q:'（　）天气不好，我们还是去爬山了。',opts:['因为','虽然','如果'],a:1,vi:'Tuy thời tiết không tốt, chúng tôi vẫn đi leo núi.',why:'Vế sau có “还是” chỉ sự trái ngược, nên dùng “虽然”. “因为” và “如果” không tạo được nghĩa nhượng bộ.'},
{t:'mc',q:'走路到学校（　）要十五分钟。',opts:['大概','特别','一直'],a:0,vi:'Đi bộ đến trường khoảng mười lăm phút.',why:'“大概” là khoảng, ước chừng, đi với số lượng thời gian. “特别” và “一直” không hợp ngữ cảnh.'},
{t:'mc',q:'你（　）去过北京吗？',opts:['以前','以后','一直'],a:0,vi:'Trước đây bạn đã từng đến Bắc Kinh chưa?',why:'“去过” (đã từng đi) kết hợp với “以前” (trước đây). “以后” là tương lai.'},
{t:'mc',q:'他跑得（　）我快。',opts:['比','和','给'],a:0,vi:'Anh ấy chạy nhanh hơn tôi.',why:'Cấu trúc so sánh “A + 比 + B + tính từ”; ở đây “比” đứng trước “我”. “和” và “给” không dùng để so sánh.'},
{t:'mc',q:'明天考试，我得（　）复习一下。',opts:['再','又','还'],a:0,vi:'Ngày mai thi, tôi phải ôn lại một chút nữa.',why:'“再” chỉ hành động sẽ lặp lại trong tương lai. “又” chỉ việc đã lặp lại, “还” không hợp vị trí này.'},
{t:'mc',q:'请你把门（　）上。',opts:['关','开','带'],a:0,vi:'Làm ơn đóng cửa lại.',why:'“关上” là đóng lại. “开上” không dùng, “带上” (mang theo) sai nghĩa.'},
{t:'mc',q:'这本书我看了三（　）了。',opts:['件','遍','张'],a:1,vi:'Cuốn sách này tôi đã đọc ba lượt rồi.',why:'“遍” là lượng từ chỉ số lần làm trọn một việc từ đầu đến cuối. “件” dùng cho quần áo, sự việc; “张” dùng cho vật phẳng.'},
{t:'mc',q:'她每天都很忙，（　）从来不说累。',opts:['可是','因为','所以'],a:0,vi:'Cô ấy ngày nào cũng rất bận, nhưng chưa bao giờ nói mệt.',why:'Hai vế đối lập (bận nhưng không kêu mệt) nên dùng “可是”. “因为” và “所以” không hợp quan hệ này.'}
]},
{t:'Phần 2',d:'Chọn câu trả lời hợp lý nhất cho câu cho sẵn.',items:[
{t:'mc',q:'你今天怎么没来上课？',opts:['我昨天去了书店。','我感冒了，头有点儿疼。','我每天都来。'],a:1,vi:'Hôm nay sao bạn không đến lớp? → Tôi bị cảm, hơi đau đầu.',why:'Câu hỏi “怎么” hỏi nguyên nhân, nên chọn câu nêu lý do nghỉ học.'},
{t:'mc',q:'谢谢你帮我找到手机。',opts:['不客气，应该的。','对不起。','没关系，我不去。'],a:0,vi:'Cảm ơn bạn đã giúp tôi tìm được điện thoại. → Không có gì, nên làm mà.',why:'Đáp lại lời cảm ơn dùng “不客气”. “对不起” là lời xin lỗi.'},
{t:'mc',q:'请问，去火车站怎么走？',opts:['一直往前走，然后往左拐。','我坐火车去。','火车很快。'],a:0,vi:'Xin hỏi, đi đến ga tàu thế nào? → Đi thẳng rồi rẽ trái.',why:'Câu hỏi hỏi đường nên trả lời bằng chỉ đường.'},
{t:'mc',q:'这件衣服多少钱？',opts:['我很喜欢。','一百二十块。','在商店里买的。'],a:1,vi:'Cái áo này bao nhiêu tiền? → 120 tệ.',why:'“多少钱” hỏi giá nên đáp bằng giá tiền.'},
{t:'mc',q:'你想喝点儿什么？',opts:['来杯热茶吧。','我已经去过了。','他不在家。'],a:0,vi:'Bạn muốn uống gì? → Cho tôi tách trà nóng.',why:'Câu hỏi về đồ uống nên chọn câu gọi đồ uống.'},
{t:'mc',q:'对不起，我来晚了。',opts:['没关系，快请坐。','不客气。','再见。'],a:0,vi:'Xin lỗi, tôi đến muộn. → Không sao, mời ngồi nhanh.',why:'Đáp lại lời xin lỗi dùng “没关系”.'},
{t:'mc',q:'你周末一般做什么？',opts:['我昨天去了公园。','我喜欢在家看书或者打球。','我明年毕业。'],a:1,vi:'Cuối tuần bạn thường làm gì? → Tôi thích ở nhà đọc sách hoặc chơi bóng.',why:'“一般” hỏi thói quen. Đáp án B nói về việc thường làm, A nói về việc đã làm hôm qua.'},
{t:'mc',q:'你怎么了？脸色不太好。',opts:['我有点儿不舒服，想回家休息。','我的脸很大。','我很高兴见到你。'],a:0,vi:'Bạn sao vậy? Sắc mặt không tốt lắm. → Tôi hơi khó chịu trong người, muốn về nhà nghỉ.',why:'Câu hỏi quan tâm sức khỏe nên trả lời bằng tình trạng cơ thể.'},
{t:'mc',q:'这个菜怎么样？',opts:['有点儿咸，不过很好吃。','它是我的朋友。','我不是学生。'],a:0,vi:'Món này thế nào? → Hơi mặn nhưng rất ngon.',why:'“怎么样” hỏi nhận xét nên chọn câu đánh giá món ăn.'},
{t:'mc',q:'你要不要跟我们一起去看电影？',opts:['好啊，几点开始？','不是，他是老师。','我看完了电影院。'],a:0,vi:'Bạn có muốn đi xem phim với chúng tôi không? → Được chứ, mấy giờ bắt đầu?',why:'Câu rủ rê cần đồng ý hoặc từ chối. Chỉ B tiếp lời hợp lý.'}
]},
{t:'Phần 3',d:'Đọc đoạn văn, chọn đáp án đúng.',items:[
{t:'mc',ctx:'小王每天早上六点起床，先跑步半个小时，然后吃早饭。他说身体好比什么都重要，所以不管天气怎么样，他都坚持锻炼。',q:'小王起床以后先做什么？',opts:['吃早饭','看书','跑步'],a:2,vi:'Mỗi sáng Tiểu Vương dậy lúc 6 giờ, chạy bộ nửa tiếng trước rồi mới ăn sáng. Anh nói sức khỏe tốt quan trọng hơn mọi thứ, nên bất kể thời tiết thế nào đều kiên trì luyện tập. → Dậy xong Tiểu Vương làm gì trước?',why:'“先跑步半个小时，然后吃早饭”: chạy bộ trước, ăn sáng sau.'},
{t:'mc',ctx:'小王每天早上六点起床，先跑步半个小时，然后吃早饭。他说身体好比什么都重要，所以不管天气怎么样，他都坚持锻炼。',q:'小王觉得什么最重要？',opts:['工作','钱','身体'],a:2,vi:'→ Tiểu Vương thấy điều gì quan trọng nhất?',why:'“身体好比什么都重要” nghĩa là sức khỏe quan trọng hơn mọi thứ.'},
{t:'mc',ctx:'小王每天早上六点起床，先跑步半个小时，然后吃早饭。他说身体好比什么都重要，所以不管天气怎么样，他都坚持锻炼。',q:'下雨的时候，小王会怎么做？',opts:['不锻炼','也锻炼','在家睡觉'],a:1,vi:'→ Khi trời mưa, Tiểu Vương sẽ làm gì?',why:'“不管天气怎么样，都坚持锻炼” nghĩa là thời tiết nào cũng tập, kể cả mưa.'},
{t:'mc',ctx:'下个月是我妈妈的生日，我想送她一块手表。我去了三家商店，最后在一家小店里找到了一块又漂亮又便宜的。希望妈妈会喜欢。',q:'谁的生日快到了？',opts:['妈妈','爸爸','朋友'],a:0,vi:'Tháng sau là sinh nhật mẹ tôi, tôi muốn tặng mẹ một chiếc đồng hồ. Tôi đi ba cửa hàng, cuối cùng ở một tiệm nhỏ tìm được chiếc vừa đẹp vừa rẻ. Hy vọng mẹ sẽ thích. → Sinh nhật ai sắp đến?',why:'Câu đầu: “我妈妈的生日”.'},
{t:'mc',ctx:'下个月是我妈妈的生日，我想送她一块手表。我去了三家商店，最后在一家小店里找到了一块又漂亮又便宜的。希望妈妈会喜欢。',q:'“我”想送妈妈什么？',opts:['手表','衣服','鞋'],a:0,vi:'→ “Tôi” muốn tặng mẹ gì?',why:'“想送她一块手表”: món quà là đồng hồ.'},
{t:'mc',ctx:'下个月是我妈妈的生日，我想送她一块手表。我去了三家商店，最后在一家小店里找到了一块又漂亮又便宜的。希望妈妈会喜欢。',q:'那块手表怎么样？',opts:['又旧又贵','又漂亮又便宜','有点儿小'],a:1,vi:'→ Chiếc đồng hồ đó thế nào?',why:'“又漂亮又便宜” là vừa đẹp vừa rẻ.'},
{t:'mc',ctx:'我家附近新开了一家超市，东西很多，价格也比别的地方便宜。每个星期六，我都和妈妈一起去买菜。昨天我们买了很多水果和牛奶。',q:'超市在哪儿？',opts:['离家很远','在家附近','在学校里'],a:1,vi:'Gần nhà tôi mới mở một siêu thị, đồ rất nhiều, giá cũng rẻ hơn nơi khác. Thứ Bảy hàng tuần tôi đều cùng mẹ đi mua thức ăn. Hôm qua chúng tôi mua nhiều trái cây và sữa. → Siêu thị ở đâu?',why:'“我家附近新开了一家超市” nghĩa là siêu thị ở gần nhà.'},
{t:'mc',ctx:'我家附近新开了一家超市，东西很多，价格也比别的地方便宜。每个星期六，我都和妈妈一起去买菜。昨天我们买了很多水果和牛奶。',q:'他们什么时候去超市？',opts:['每个星期六','每天晚上','每个星期天'],a:0,vi:'→ Họ đi siêu thị khi nào?',why:'“每个星期六，我都和妈妈一起去买菜”.'},
{t:'mc',ctx:'小林学习汉语已经三年了。他刚开始学的时候，觉得发音很难，现在他说得越来越好了。他打算明年去中国学习。',q:'小林刚开始学汉语时觉得什么很难？',opts:['写汉字','发音','语法'],a:1,vi:'Tiểu Lâm học tiếng Trung đã ba năm. Lúc mới học, cậu thấy phát âm rất khó, giờ nói ngày càng tốt. Cậu dự định sang Trung Quốc học vào năm sau. → Lúc mới học Tiểu Lâm thấy gì khó?',why:'“刚开始学的时候，觉得发音很难”.'},
{t:'mc',ctx:'小林学习汉语已经三年了。他刚开始学的时候，觉得发音很难，现在他说得越来越好了。他打算明年去中国学习。',q:'小林明年打算做什么？',opts:['去中国学习','教汉语','回家工作'],a:0,vi:'→ Năm sau Tiểu Lâm dự định làm gì?',why:'“打算明年去中国学习”.'}
]}
],
W:[
{t:'Phần 1',d:'Sắp xếp các từ cho sẵn thành câu hoàn chỉnh.',items:[
{t:'order',words:['我','去','明天','北京','出差'],a:['我明天去北京出差。','明天我去北京出差。'],vi:'Ngày mai tôi đi Bắc Kinh công tác.',why:'Trật tự: chủ ngữ + thời gian + động từ + nơi chốn + mục đích. Từ chỉ thời gian đứng trước động từ, hoặc đầu câu.'},
{t:'order',words:['这本书','非常','我觉得','有意思'],a:['我觉得这本书非常有意思。'],vi:'Tôi thấy cuốn sách này rất thú vị.',why:'“我觉得” mở câu, sau đó là mệnh đề “这本书非常有意思”. Phó từ “非常” đứng trước tính từ.'},
{t:'order',words:['他','把','作业','做完了','已经'],a:['他已经把作业做完了。'],vi:'Anh ấy đã làm xong bài tập rồi.',why:'Câu chữ “把”: chủ ngữ + 已经 + 把 + tân ngữ + động từ. Phó từ “已经” đặt trước “把”.'},
{t:'order',words:['请给我','热','一杯','咖啡'],a:['请给我一杯热咖啡。'],vi:'Làm ơn cho tôi một tách cà phê nóng.',why:'Định ngữ đứng trước danh từ theo thứ tự: số lượng từ + tính từ + danh từ → “一杯热咖啡”.'},
{t:'order',words:['弟弟','比','高','我','一点儿'],a:['弟弟比我高一点儿。'],vi:'Em trai cao hơn tôi một chút.',why:'Câu so sánh: A + 比 + B + tính từ + 一点儿. “一点儿” đứng cuối câu để chỉ mức chênh lệch.'}
]},
{t:'Phần 2',d:'Dựa vào pinyin, viết chữ Hán còn thiếu.',items:[
{t:'fill',q:'他今天很高{}（xìng）。',a:'兴',vi:'Hôm nay anh ấy rất vui.',why:'“高兴” (gāoxìng) nghĩa là vui. Chữ “兴” gồm bộ 八 phía trên.'},
{t:'fill',q:'这件衣服太{}（guì）了。',a:'贵',vi:'Cái áo này đắt quá.',why:'“贵” (guì) nghĩa là đắt, có bộ 贝 (tiền, của cải).'},
{t:'fill',q:'请你{}（děng）我一下。',a:'等',vi:'Xin bạn đợi tôi một chút.',why:'“等” (děng) nghĩa là đợi, chờ. Có bộ 竹 phía trên.'},
{t:'fill',q:'我{}（zuó）天去了商店。',a:'昨',vi:'Hôm qua tôi đã đi cửa hàng.',why:'“昨天” (zuótiān) là hôm qua. Chữ “昨” có bộ 日 bên trái.'},
{t:'fill',q:'这个问{}（tí）很难。',a:'题',vi:'Câu hỏi này rất khó.',why:'“问题” (wèntí) là vấn đề, câu hỏi. Chữ “题” có bộ 页 bên phải.'}
]}
],
S:[
{t:'Phần 1',d:'Nghe và lặp lại câu.',items:[
{t:'speak',kind:'repeat',say:'我今天要去超市买东西。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'我今天要去超市买东西。',keys:[],vi:'Hôm nay tôi phải đi siêu thị mua đồ.',why:'Chú ý thanh 4 của “要” và “去”, đọc rõ “超市”.'},
{t:'speak',kind:'repeat',say:'请问，附近有地铁站吗？',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'请问，附近有地铁站吗？',keys:[],vi:'Xin hỏi, gần đây có ga tàu điện ngầm không?',why:'Câu hỏi, lên giọng ở cuối câu với “吗”.'},
{t:'speak',kind:'repeat',say:'这个周末我们一起去爬山吧。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'这个周末我们一起去爬山吧。',keys:[],vi:'Cuối tuần này chúng ta cùng đi leo núi nhé.',why:'“吧” đọc nhẹ, mang ý đề nghị.'},
{t:'speak',kind:'repeat',say:'他每天骑自行车去上班。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'他每天骑自行车去上班。',keys:[],vi:'Anh ấy mỗi ngày đạp xe đi làm.',why:'Giữ nhịp đều, đọc rõ “自行车” (zìxíngchē).'},
{t:'speak',kind:'repeat',say:'你喜欢喝茶还是喝咖啡？',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'你喜欢喝茶还是喝咖啡？',keys:[],vi:'Bạn thích uống trà hay uống cà phê?',why:'Cấu trúc lựa chọn “A还是B”, nhấn nhẹ vào “还是”.'}
]},
{t:'Phần 2',d:'Nghe câu hỏi và trả lời ngắn.',items:[
{t:'speak',kind:'answer',say:'你叫什么名字？你是哪国人？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我叫小明，我是越南人。',keys:['叫','越南','人'],vi:'Bạn tên gì? Bạn là người nước nào?',why:'Trả lời đủ cả hai ý: tên và quốc tịch. Mẫu: 我叫…，我是…人。'},
{t:'speak',kind:'answer',say:'你每天几点起床？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我每天早上六点半起床。',keys:['点','起床'],vi:'Mỗi ngày bạn mấy giờ dậy?',why:'Dùng mẫu: 我每天…点起床. Giờ đặt trước động từ.'},
{t:'speak',kind:'answer',say:'你喜欢什么运动？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我喜欢游泳，也喜欢打篮球。',keys:['喜欢','游泳','篮球'],vi:'Bạn thích môn thể thao nào?',why:'Dùng “喜欢” + môn thể thao. Có thể thêm “也” để nêu thêm một môn.'},
{t:'speak',kind:'answer',say:'今天天气怎么样？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'今天天气很好，不冷也不热。',keys:['天气','很','冷','热'],vi:'Hôm nay thời tiết thế nào?',why:'Mô tả bằng tính từ: 今天天气+很+tính từ. Nhớ có “很” trước tính từ.'},
{t:'speak',kind:'answer',say:'你家有几口人？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我家有四口人，爸爸、妈妈、姐姐和我。',keys:['口人','爸爸','妈妈'],vi:'Nhà bạn có mấy người?',why:'Lượng từ chỉ người trong gia đình là “口”. Sau đó liệt kê các thành viên.'}
]},
{t:'Phần 3',d:'Trả lời câu hỏi mở về chủ đề quen thuộc (câu hỏi hiện trên màn hình).',items:[
{t:'speak',kind:'open',say:'请介绍一下你的家人。',show:'请介绍一下你的家人。',q:'Nói khoảng 2-3 câu.',model:'我家有四口人。爸爸是老师，妈妈是医生。我还有一个姐姐，她在上大学。',keys:['爸爸','妈妈','姐姐','家'],vi:'Hãy giới thiệu một chút về người nhà của bạn.',why:'Nêu số người, rồi nghề nghiệp hoặc đặc điểm từng người.'},
{t:'speak',kind:'open',say:'你周末一般做什么？为什么？',show:'你周末一般做什么？为什么？',q:'Nói khoảng 2-3 câu, có nêu lý do.',model:'我周末一般在家看书或者去公园散步，因为我喜欢安静的生活。',keys:['周末','因为','喜欢'],vi:'Cuối tuần bạn thường làm gì? Vì sao?',why:'Nêu việc làm, rồi dùng “因为” để giải thích lý do.'},
{t:'speak',kind:'open',say:'请说说你最喜欢的一个城市。',show:'请说说你最喜欢的一个城市。',q:'Nói khoảng 2-3 câu.',model:'我最喜欢河内。那里的东西很好吃，天气也不错，人们都很热情。',keys:['最喜欢','城市','因为','好吃'],vi:'Hãy nói về một thành phố mà bạn thích nhất.',why:'Nêu tên thành phố, rồi 1-2 lý do dùng từ miêu tả quen thuộc.'},
{t:'speak',kind:'open',say:'你为什么学习汉语？',show:'你为什么学习汉语？',q:'Nói khoảng 2-3 câu.',model:'我学习汉语，因为我想去中国工作。汉语很有意思，我也喜欢中国文化。',keys:['因为','汉语','想','喜欢'],vi:'Vì sao bạn học tiếng Trung?',why:'Dùng mẫu “因为…” hoặc “我想…” để nêu mục đích.'},
{t:'speak',kind:'open',say:'请说说你昨天做了什么。',show:'请说说你昨天做了什么。',q:'Nói khoảng 2-3 câu, dùng thì quá khứ với “了”.',model:'昨天我早上去上班，下午和朋友一起吃了饭，晚上在家看了电影。',keys:['昨天','了','朋友','晚上'],vi:'Hãy kể bạn đã làm gì hôm qua.',why:'Dùng từ chỉ thời gian (早上, 下午, 晚上) và trợ từ “了” sau động từ.'}
]}
]};
