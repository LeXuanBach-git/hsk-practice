window.EXS=window.EXS||{3:[],4:[]};
EXS[3].push({
L:[
{t:'Phần 1',d:'Nghe một đoạn ngắn, xác định câu cho sẵn đúng hay sai.',items:[
{t:'mc',tf:1,say:'我的手机没电了，我得先充电，然后再给你回电话。',q:'他要先给手机充电。',opts:['Đúng','Sai'],a:0,vi:'Điện thoại của tôi hết pin, tôi phải sạc trước rồi mới gọi lại cho bạn. → Anh ấy phải sạc điện thoại trước.',why:'“先充电，然后再回电话” cho biết việc đầu tiên là sạc pin nên câu cho sẵn là Đúng.'},
{t:'mc',tf:1,say:'我昨天给朋友发了一条短信，可是他一直没回。',q:'朋友已经回短信了。',opts:['Đúng','Sai'],a:1,vi:'Hôm qua tôi nhắn tin cho bạn nhưng cậu ấy mãi chưa trả lời. → Bạn đã trả lời tin nhắn rồi.',why:'“一直没回” nghĩa là vẫn chưa trả lời, trái với câu cho sẵn nên là Sai.'},
{t:'mc',tf:1,say:'这台电脑是去年买的，用起来很快，我很满意。',q:'他对电脑不满意。',opts:['Đúng','Sai'],a:1,vi:'Chiếc máy tính này mua năm ngoái, dùng rất nhanh, tôi rất hài lòng. → Anh ấy không hài lòng về máy tính.',why:'Đoạn nghe nói “我很满意” (rất hài lòng), ngược với câu cho sẵn nên là Sai.'},
{t:'mc',tf:1,say:'学校的网络今天有问题，我们上不了网。',q:'今天学校不能上网。',opts:['Đúng','Sai'],a:0,vi:'Mạng của trường hôm nay có sự cố, chúng tôi không vào mạng được. → Hôm nay trường không thể lên mạng.',why:'“上不了网” nghĩa là không vào mạng được, khớp với câu cho sẵn nên là Đúng.'},
{t:'mc',tf:1,say:'我每天晚上都和奶奶视频，她说看到我就很高兴。',q:'他每天早上和奶奶视频。',opts:['Đúng','Sai'],a:1,vi:'Tối nào tôi cũng gọi video với bà, bà nói thấy tôi là vui. → Mỗi sáng anh ấy gọi video với bà.',why:'Đoạn nghe nói “每天晚上” (mỗi tối), không phải buổi sáng nên là Sai.'},
{t:'mc',tf:1,say:'这个周末天气不好，我们决定不去公园了，在家看电影。',q:'他们周末在家。',opts:['Đúng','Sai'],a:0,vi:'Cuối tuần này thời tiết xấu, chúng tôi quyết định không đi công viên nữa, ở nhà xem phim. → Cuối tuần họ ở nhà.',why:'“在家看电影” khớp với câu cho sẵn nên là Đúng.'},
{t:'mc',tf:1,say:'小李的电子邮件地址我写在本子上了，你自己看吧。',q:'地址写在本子上。',opts:['Đúng','Sai'],a:0,vi:'Địa chỉ email của Tiểu Lý tôi ghi trong cuốn vở rồi, bạn tự xem nhé. → Địa chỉ được ghi trong vở.',why:'“写在本子上了” khớp hoàn toàn với câu cho sẵn nên là Đúng.'},
{t:'mc',tf:1,say:'我买了一个新耳机，可是太贵了，花了五百块。',q:'耳机很便宜。',opts:['Đúng','Sai'],a:1,vi:'Tôi mua một chiếc tai nghe mới, nhưng đắt quá, tốn năm trăm tệ. → Tai nghe rất rẻ.',why:'Đoạn nghe nói “太贵了” (đắt quá), trái với “便宜” nên là Sai.'},
{t:'mc',tf:1,say:'他的汉语说得很好，因为他在中国住了三年。',q:'他在中国住过。',opts:['Đúng','Sai'],a:0,vi:'Anh ấy nói tiếng Trung rất giỏi vì đã sống ở Trung Quốc ba năm. → Anh ấy từng sống ở Trung Quốc.',why:'“在中国住了三年” nghĩa là đã từng sống ở Trung Quốc nên là Đúng.'},
{t:'mc',tf:1,say:'我弟弟喜欢玩儿电脑游戏，可是妈妈只让他周末玩儿。',q:'弟弟每天都可以玩儿游戏。',opts:['Đúng','Sai'],a:1,vi:'Em trai tôi thích chơi game trên máy tính, nhưng mẹ chỉ cho chơi vào cuối tuần. → Em trai ngày nào cũng được chơi game.',why:'“只让他周末玩儿” nghĩa là chỉ cuối tuần mới được chơi, nên câu cho sẵn là Sai.'}
]},
{t:'Phần 2',d:'Nghe đoạn hội thoại ngắn, chọn đáp án đúng.',items:[
{t:'mc',say:'男：你的手机怎么了？\n女：屏幕坏了，我下午去商店修。',q:'女的下午要做什么？',opts:['买新手机','去商店修手机','给朋友打电话'],a:1,vi:'Nam: Điện thoại của bạn sao vậy? Nữ: Hỏng màn hình, chiều tôi ra cửa hàng sửa. → Chiều nay người nữ làm gì?',why:'“下午去商店修” là đi cửa hàng sửa điện thoại. Mua máy mới và gọi điện không được nhắc đến.'},
{t:'mc',say:'女：你怎么不回我微信？\n男：对不起，我的手机昨天丢了。',q:'男的为什么没回微信？',opts:['手机丢了','没有时间','忘记密码了'],a:0,vi:'Nữ: Sao bạn không trả lời WeChat của tôi? Nam: Xin lỗi, hôm qua tôi làm mất điện thoại. → Vì sao người nam không trả lời?',why:'Lý do nói thẳng: “手机昨天丢了”. Không có chi tiết bận hay quên mật khẩu.'},
{t:'mc',say:'男：这台电脑多少钱？\n女：原来四千，现在便宜五百。',q:'电脑现在多少钱？',opts:['四千块','四千五百块','三千五百块'],a:2,vi:'Nam: Máy tính này bao nhiêu tiền? Nữ: Trước là 4000, giờ rẻ hơn 500. → Máy tính hiện giá bao nhiêu?',why:'“便宜五百” là giảm 500: 4000 - 500 = 3500. 4000 là giá cũ, 4500 là cộng nhầm.'},
{t:'mc',say:'女：会议几点开始？\n男：下午两点，我给你发了电子邮件。',q:'男的怎么通知女的？',opts:['打电话','发电子邮件','发短信'],a:1,vi:'Nữ: Mấy giờ họp bắt đầu? Nam: 2 giờ chiều, tôi đã gửi email cho bạn. → Người nam thông báo cho người nữ bằng cách nào?',why:'“我给你发了电子邮件” là gửi email. Gọi điện và nhắn tin không được nhắc đến.'},
{t:'mc',say:'男：网络太慢了，我看不了视频。\n女：我家的网很快，你来我家看吧。',q:'女的建议男的做什么？',opts:['在家等','换手机','去她家看'],a:2,vi:'Nam: Mạng chậm quá, tôi không xem được video. Nữ: Mạng nhà tôi rất nhanh, bạn qua nhà tôi xem đi. → Người nữ đề nghị người nam làm gì?',why:'Lời đề nghị là “你来我家看吧”. Chờ ở nhà và đổi điện thoại không được nhắc đến.'},
{t:'mc',say:'女：你每天用手机做什么？\n男：主要是看新闻，有时候也玩儿游戏。',q:'男的主要用手机做什么？',opts:['看新闻','玩儿游戏','发短信'],a:0,vi:'Nữ: Mỗi ngày bạn dùng điện thoại làm gì? Nam: Chủ yếu là đọc tin tức, thỉnh thoảng cũng chơi game. → Người nam chủ yếu dùng điện thoại làm gì?',why:'“主要是看新闻” cho biết việc chính. Chơi game chỉ là “有时候”.'},
{t:'mc',say:'男：我想给奶奶买一部手机。\n女：她年纪大了，字大一点儿的比较好。',q:'女的觉得买什么样的手机好？',opts:['字大的','很便宜的','颜色漂亮的'],a:0,vi:'Nam: Tôi muốn mua cho bà một chiếc điện thoại. Nữ: Bà lớn tuổi rồi, loại chữ to một chút thì tốt hơn. → Người nữ thấy nên mua loại nào?',why:'Người nữ nói “字大一点儿的比较好”. Giá rẻ và màu đẹp không được nhắc đến.'},
{t:'mc',say:'女：喂，你在哪儿？\n男：我在地铁上，信号不好，一会儿再打给你。',q:'男的为什么一会儿再打？',opts:['没有电了','信号不好','正在开会'],a:1,vi:'Nữ: A lô, bạn đang ở đâu? Nam: Tôi đang trên tàu điện ngầm, sóng không tốt, lát nữa gọi lại. → Vì sao người nam lát nữa mới gọi lại?',why:'Lý do là “信号不好” (sóng yếu). Hết pin và đang họp không được nhắc đến.'},
{t:'mc',say:'男：你的照片是用手机拍的吗？\n女：不是，是用相机拍的。',q:'照片是用什么拍的？',opts:['手机','电脑','相机'],a:2,vi:'Nam: Ảnh của bạn chụp bằng điện thoại à? Nữ: Không, chụp bằng máy ảnh. → Ảnh được chụp bằng gì?',why:'Người nữ phủ nhận “手机” và nói “用相机拍的”. Đây là bẫy vì điện thoại được nhắc nhưng bị loại.'},
{t:'mc',say:'女：这个密码我总是记不住。\n男：你写在本子上吧。',q:'男的建议女的怎么做？',opts:['换一个密码','写在本子上','问老师'],a:1,vi:'Nữ: Mật khẩu này tôi cứ nhớ không nổi. Nam: Bạn ghi vào vở đi. → Người nam khuyên người nữ làm gì?',why:'Lời khuyên là “写在本子上”. Đổi mật khẩu và hỏi thầy giáo không được nhắc đến.'}
]},
{t:'Phần 3',d:'Nghe hội thoại hoặc đoạn văn dài hơn, chọn đáp án đúng.',items:[
{t:'mc',say:'男：小王，你的电脑修好了吗？\n女：还没有，师傅说要等两天，因为需要换一个新的零件。\n男：那你这两天怎么工作？\n女：我先用公司的电脑。',q:'女的这两天用什么工作？',opts:['自己的电脑','公司的电脑','朋友的电脑'],a:1,vi:'Nam: Tiểu Vương, máy tính của bạn sửa xong chưa? Nữ: Chưa, thợ bảo phải đợi hai ngày vì cần thay linh kiện mới. Nam: Vậy hai ngày này bạn làm việc thế nào? Nữ: Tôi dùng máy của công ty trước. → Hai ngày này người nữ dùng gì để làm việc?',why:'Câu cuối: “我先用公司的电脑”. Máy của cô ấy đang sửa, không nhắc đến máy của bạn.'},
{t:'mc',say:'我以前很少用手机，因为觉得太贵。后来朋友送了我一部旧手机，我发现很方便，现在每天都离不开它。',q:'他为什么开始用手机？',opts:['朋友送了一部','自己买了新的','工作需要'],a:0,vi:'Trước đây tôi ít dùng điện thoại vì thấy đắt. Sau đó bạn tặng tôi một chiếc cũ, tôi thấy rất tiện, giờ ngày nào cũng không rời nó. → Vì sao anh ấy bắt đầu dùng điện thoại?',why:'“朋友送了我一部旧手机” là nguyên nhân. Anh ấy không tự mua và không nhắc đến công việc.'},
{t:'mc',say:'女：你昨天晚上给我打电话了吗？\n男：打了，可是你没接。\n女：不好意思，我在洗澡，没听见。',q:'女的为什么没接电话？',opts:['在洗澡','在开会','睡着了'],a:0,vi:'Nữ: Tối qua bạn có gọi cho tôi không? Nam: Có, nhưng bạn không nghe máy. Nữ: Xin lỗi, tôi đang tắm nên không nghe thấy. → Vì sao người nữ không nghe máy?',why:'Người nữ giải thích “我在洗澡”. Họp và ngủ quên không được nhắc đến.'},
{t:'mc',say:'男：我想学做饭，你能教教我吗？\n女：当然可以，你可以先在网上看一些视频。\n男：好主意。',q:'女的让男的先做什么？',opts:['去超市买菜','去饭店吃饭','在网上看视频'],a:2,vi:'Nam: Tôi muốn học nấu ăn, bạn dạy tôi được không? Nữ: Dĩ nhiên được, bạn có thể xem một số video trên mạng trước. Nam: Ý hay đấy. → Người nữ bảo người nam làm gì trước?',why:'Từ “先” đi với “在网上看一些视频”. Đi siêu thị và ăn nhà hàng không được nhắc đến.'},
{t:'mc',say:'现在很多人喜欢用手机付钱，出门不带钱包。可是我爸爸还是习惯用现金，他说这样心里放心。',q:'爸爸为什么习惯用现金？',opts:['觉得放心','手机太贵','不会用手机'],a:0,vi:'Bây giờ nhiều người thích thanh toán bằng điện thoại, ra ngoài không mang ví. Nhưng bố tôi vẫn quen dùng tiền mặt, ông nói như vậy yên tâm hơn. → Vì sao bố quen dùng tiền mặt?',why:'Ông nói “心里放心” (thấy yên tâm). Không nhắc đến chuyện điện thoại đắt hay không biết dùng.'},
{t:'mc',say:'女：今天的作业你做完了吗？\n男：还没有，我的电脑突然坏了，文件都没保存。\n女：那你得重新做了。',q:'男的作业为什么没做完？',opts:['太难了','电脑坏了','没有时间'],a:1,vi:'Nữ: Bài tập hôm nay bạn làm xong chưa? Nam: Chưa, máy tính của tôi đột nhiên hỏng, tệp chưa lưu. Nữ: Vậy bạn phải làm lại rồi. → Vì sao bài tập của người nam chưa xong?',why:'Lý do là “电脑突然坏了”. Độ khó và thiếu thời gian không được nhắc đến.'},
{t:'mc',say:'男：这个周末你有空吗？我想请你帮我看看新买的电脑。\n女：周六我要加班，周日可以。\n男：那就周日下午吧。',q:'他们什么时候见面？',opts:['周六上午','周六下午','周日下午'],a:2,vi:'Nam: Cuối tuần này bạn rảnh không? Tôi muốn nhờ bạn xem giúp máy tính mới mua. Nữ: Thứ Bảy tôi phải tăng ca, Chủ nhật thì được. Nam: Vậy Chủ nhật chiều nhé. → Khi nào họ gặp nhau?',why:'Thứ Bảy bận tăng ca nên chốt “周日下午”. Hai đáp án thứ Bảy là bẫy.'},
{t:'mc',say:'我女儿今年七岁，她很喜欢用平板电脑看动画片。我规定她每天最多看半个小时，看完就要去玩儿别的。',q:'女儿每天最多看多长时间？',opts:['半个小时','一个小时','两个小时'],a:0,vi:'Con gái tôi năm nay bảy tuổi, rất thích dùng máy tính bảng xem phim hoạt hình. Tôi quy định mỗi ngày xem tối đa nửa tiếng, xem xong phải đi chơi việc khác. → Mỗi ngày con gái xem tối đa bao lâu?',why:'“最多看半个小时” là nửa tiếng. Một và hai tiếng không được nhắc đến.'},
{t:'mc',say:'女：你怎么这么早就到公司了？\n男：昨天晚上我给客人发的邮件写错了地址，我想早点儿来改一下。',q:'男的为什么早到公司？',opts:['要见客人','要改邮件地址','要开会'],a:1,vi:'Nữ: Sao bạn đến công ty sớm vậy? Nam: Tối qua tôi viết sai địa chỉ trong email gửi khách, muốn đến sớm sửa lại. → Vì sao người nam đến công ty sớm?',why:'Anh ấy nói rõ muốn “改一下” địa chỉ email viết sai. Khách chỉ là người nhận email, không có chuyện gặp khách.'},
{t:'mc',say:'男：请问，这里有无线网吗？\n女：有，密码在墙上，你自己看一下。\n男：谢谢。',q:'密码在哪儿？',opts:['菜单上','手机里','墙上'],a:2,vi:'Nam: Xin hỏi ở đây có wifi không? Nữ: Có, mật khẩu ở trên tường, bạn tự xem nhé. Nam: Cảm ơn. → Mật khẩu ở đâu?',why:'Người nữ nói “密码在墙上”. Thực đơn và điện thoại không được nhắc đến.'}
]}
],
R:[
{t:'Phần 1',d:'Chọn từ thích hợp điền vào chỗ trống.',items:[
{t:'mc',q:'我的手机没电了，你的（　）借我用一下吗？',opts:['地铁','充电器','眼镜'],a:1,vi:'Điện thoại tôi hết pin, bạn cho tôi mượn cục sạc của bạn một chút được không?',why:'Điện thoại hết pin thì cần “充电器” (cục sạc). “地铁” và “眼镜” không liên quan.'},
{t:'mc',q:'请把你的电话号码（　）我，好吗？',opts:['告诉','离','像'],a:0,vi:'Làm ơn cho tôi số điện thoại của bạn, được không?',why:'“告诉我” là nói cho tôi biết. “离” và “像” không đi với cấu trúc này.'},
{t:'mc',q:'这个手机比那个（　）多了。',opts:['非常','特别','便宜'],a:2,vi:'Chiếc điện thoại này rẻ hơn chiếc kia nhiều.',why:'Cấu trúc “A比B + tính từ + 多了”. “非常” và “特别” là phó từ, không đứng sau “比那个” để so sánh.'},
{t:'mc',q:'他一边走路，（　）看手机，很不安全。',opts:['一起','一直','一边'],a:2,vi:'Anh ấy vừa đi vừa xem điện thoại, rất không an toàn.',why:'“一边…一边…” diễn tả hai hành động đồng thời. “一起” và “一直” không tạo thành cặp này.'},
{t:'mc',q:'我昨天给她发了三（　）短信。',opts:['件','条','张'],a:1,vi:'Hôm qua tôi đã nhắn cho cô ấy ba tin nhắn.',why:'Lượng từ của “短信” là “条”. “件” dùng cho quần áo, sự việc; “张” dùng cho vật phẳng.'},
{t:'mc',q:'这台电脑我已经用了五年（　），还很好用。',opts:['过','着','了'],a:2,vi:'Máy tính này tôi đã dùng năm năm rồi, vẫn còn dùng tốt.',why:'“用了五年了” dùng “了” cuối câu để chỉ trạng thái đã kéo dài đến hiện tại. “过” và “着” không hợp vị trí này.'},
{t:'mc',q:'我（　）想给你打电话，可是手机没电了。',opts:['已经','本来','一共'],a:1,vi:'Vốn dĩ tôi định gọi cho bạn, nhưng điện thoại hết pin.',why:'“本来想…可是…” diễn tả dự định ban đầu không thực hiện được. “已经” và “一共” không hợp nghĩa.'},
{t:'mc',q:'昨天晚上我的电脑（　）打不开了。',opts:['突然','还是','为了'],a:0,vi:'Tối qua máy tính của tôi đột nhiên không mở được.',why:'“突然” là bỗng nhiên, hợp với sự cố bất ngờ. “还是” và “为了” không đứng trước động từ ở đây.'},
{t:'mc',q:'（　）你有时间，就来帮我看看这个手机吧。',opts:['如果','虽然','因为'],a:0,vi:'Nếu bạn có thời gian thì qua xem giúp tôi chiếc điện thoại này nhé.',why:'Vế sau có “就” nên vế trước dùng “如果” (nếu). “虽然” cần “但是”, “因为” cần “所以”.'},
{t:'mc',q:'我的邮箱满了，（　）收不到新邮件。',opts:['但是','所以','如果'],a:1,vi:'Hộp thư của tôi đầy rồi, nên không nhận được email mới.',why:'Vế sau là kết quả của vế trước nên dùng “所以”. “但是” chỉ quan hệ đối lập, “如果” chỉ giả thiết.'}
]},
{t:'Phần 2',d:'Chọn câu trả lời hợp lý nhất cho câu cho sẵn.',items:[
{t:'mc',q:'你的手机号码是多少？',opts:['我的手机是新的。','我的号码是一三八零五六七二四一九。','我每天都用手机。'],a:1,vi:'Số điện thoại của bạn là bao nhiêu? → Số của tôi là 13805672419.',why:'“多少” hỏi con số nên cần đáp bằng dãy số. Hai câu còn lại không nêu số.'},
{t:'mc',q:'你怎么不接我的电话？',opts:['对不起，我刚才在开会。','不客气。','我接过你一次。'],a:0,vi:'Sao bạn không nghe điện thoại của tôi? → Xin lỗi, vừa nãy tôi đang họp.',why:'“怎么” hỏi nguyên nhân nên chọn câu xin lỗi và nêu lý do. “不客气” dùng đáp lại lời cảm ơn.'},
{t:'mc',q:'能不能用一下你的电脑？',opts:['电脑很贵。','今天天气不错。','当然可以，请用。'],a:2,vi:'Tôi dùng máy tính của bạn một chút được không? → Dĩ nhiên được, mời dùng.',why:'Câu xin phép cần đáp đồng ý hoặc từ chối. Chỉ C trả lời trực tiếp.'},
{t:'mc',q:'你的邮件我收到了，谢谢！',opts:['我没有邮件。','你写得真好。','不客气，有问题再联系我。'],a:2,vi:'Tôi nhận được email của bạn rồi, cảm ơn! → Đừng khách sáo, có vấn đề cứ liên lạc với tôi.',why:'Đáp lại lời cảm ơn dùng “不客气”. A mâu thuẫn với câu hỏi, B không phù hợp ngữ cảnh.'},
{t:'mc',q:'这个视频你看过吗？',opts:['看过，非常有意思。','他是我的同学。','我明天去看。'],a:0,vi:'Video này bạn xem chưa? → Xem rồi, rất thú vị.',why:'“看过吗” hỏi về trải nghiệm đã có nên đáp “看过”. “他是我的同学” lạc đề, “明天去看” nói về tương lai.'},
{t:'mc',q:'手机怎么打不开了？',opts:['我很喜欢这个颜色。','可能没电了，你先充一会儿电。','手机在桌子上。'],a:1,vi:'Sao điện thoại không mở được vậy? → Có thể hết pin, bạn sạc một lúc đã.',why:'Câu hỏi tìm nguyên nhân sự cố, B đưa ra nguyên nhân và cách xử lý.'},
{t:'mc',q:'你一般用什么软件聊天？',opts:['我一般用微信。','我昨天聊了很久。','我在公司聊天。'],a:0,vi:'Bạn thường dùng phần mềm nào để trò chuyện? → Tôi thường dùng WeChat.',why:'“用什么软件” hỏi tên phần mềm nên đáp “微信”. B nói thời gian, C nói địa điểm.'},
{t:'mc',q:'喂，你听得见吗？',opts:['我已经听完了。','不是，我在家。','听得见，你声音很清楚。'],a:2,vi:'A lô, bạn nghe thấy không? → Nghe thấy, giọng bạn rất rõ.',why:'“听得见吗” hỏi có nghe thấy không nên đáp “听得见”. A và B không đúng câu hỏi.'},
{t:'mc',q:'请问，这里可以上网吗？',opts:['上网很有意思。','可以，无线网的密码在前台。','我在网上买了一本书。'],a:1,vi:'Xin hỏi ở đây lên mạng được không? → Được, mật khẩu wifi ở quầy lễ tân.',why:'Câu hỏi xin phép/hỏi khả năng, B trả lời “可以” và đưa thêm thông tin hữu ích.'},
{t:'mc',q:'你的新手机比旧的好用吗？',opts:['好用多了，照相也特别清楚。','旧手机放在家里了。','我买了两部手机。'],a:0,vi:'Điện thoại mới của bạn dùng tốt hơn cái cũ không? → Tốt hơn nhiều, chụp ảnh cũng rất nét.',why:'Câu hỏi so sánh “好用吗” cần đáp bằng nhận xét. B và C không trả lời trực tiếp.'}
]},
{t:'Phần 3',d:'Đọc đoạn văn, chọn đáp án đúng.',items:[
{t:'mc',ctx:'小美的奶奶今年七十岁了，以前不会用手机。上个月小美教她用微信，现在奶奶每天都用手机和朋友聊天，还会发照片。奶奶说，学新东西一点儿也不难，关键是不要怕。',q:'小美教奶奶做什么？',opts:['做饭','写汉字','用微信'],a:2,vi:'Bà của Tiểu Mỹ năm nay bảy mươi tuổi, trước đây không biết dùng điện thoại. Tháng trước Tiểu Mỹ dạy bà dùng WeChat, giờ ngày nào bà cũng dùng điện thoại trò chuyện với bạn, còn biết gửi ảnh. Bà nói học điều mới không khó chút nào, quan trọng là đừng sợ. → Tiểu Mỹ dạy bà làm gì?',why:'“小美教她用微信” cho biết đáp án là dùng WeChat.'},
{t:'mc',ctx:'小美的奶奶今年七十岁了，以前不会用手机。上个月小美教她用微信，现在奶奶每天都用手机和朋友聊天，还会发照片。奶奶说，学新东西一点儿也不难，关键是不要怕。',q:'奶奶现在每天做什么？',opts:['和朋友聊天','去公园跑步','看电视'],a:0,vi:'→ Bây giờ mỗi ngày bà làm gì?',why:'“每天都用手机和朋友聊天” khớp với đáp án A.'},
{t:'mc',ctx:'小美的奶奶今年七十岁了，以前不会用手机。上个月小美教她用微信，现在奶奶每天都用手机和朋友聊天，还会发照片。奶奶说，学新东西一点儿也不难，关键是不要怕。',q:'奶奶觉得学新东西怎么样？',opts:['很难','不难','很贵'],a:1,vi:'→ Bà thấy học điều mới thế nào?',why:'Bà nói “一点儿也不难”, tức là không khó chút nào.'},
{t:'mc',ctx:'我上个星期想买一台新电脑，先在网上看了很多，发现同样的电脑，网上比商店便宜三百块。可是我不太放心，所以去商店看了一下，最后还是在网上买了。电脑昨天已经送到了。',q:'网上的电脑比商店怎么样？',opts:['贵三百块','便宜三百块','一样贵'],a:1,vi:'Tuần trước tôi muốn mua máy tính mới, xem nhiều trên mạng và thấy cùng loại máy, trên mạng rẻ hơn cửa hàng 300 tệ. Nhưng tôi không yên tâm lắm nên đến cửa hàng xem, cuối cùng vẫn mua trên mạng. Máy tính hôm qua đã giao đến. → Máy tính trên mạng so với cửa hàng thế nào?',why:'“网上比商店便宜三百块”: rẻ hơn 300 tệ.'},
{t:'mc',ctx:'我上个星期想买一台新电脑，先在网上看了很多，发现同样的电脑，网上比商店便宜三百块。可是我不太放心，所以去商店看了一下，最后还是在网上买了。电脑昨天已经送到了。',q:'他为什么去商店？',opts:['想买手机','朋友在那儿工作','不太放心'],a:2,vi:'→ Vì sao anh ấy đến cửa hàng?',why:'“我不太放心，所以去商店看了一下”: lý do là không yên tâm.'},
{t:'mc',ctx:'我上个星期想买一台新电脑，先在网上看了很多，发现同样的电脑，网上比商店便宜三百块。可是我不太放心，所以去商店看了一下，最后还是在网上买了。电脑昨天已经送到了。',q:'电脑现在怎么样了？',opts:['还没买','坏了','已经送到了'],a:2,vi:'→ Máy tính hiện giờ ra sao?',why:'Câu cuối: “电脑昨天已经送到了”.'},
{t:'mc',ctx:'小刚每天晚上要玩儿一个小时游戏。妈妈担心他的眼睛，所以和他商量：只要作业做完，周末可以玩儿两个小时，平时只能玩儿半个小时。小刚同意了。',q:'妈妈为什么要和小刚商量？',opts:['担心他的眼睛','想自己玩儿','游戏太贵了'],a:0,vi:'Mỗi tối Tiểu Cương chơi game một tiếng. Mẹ lo cho mắt cậu nên bàn với cậu: chỉ cần làm xong bài tập, cuối tuần được chơi hai tiếng, ngày thường chỉ được nửa tiếng. Tiểu Cương đồng ý. → Vì sao mẹ bàn với Tiểu Cương?',why:'“妈妈担心他的眼睛” là lý do. Hai đáp án còn lại không được nhắc đến.'},
{t:'mc',ctx:'小刚每天晚上要玩儿一个小时游戏。妈妈担心他的眼睛，所以和他商量：只要作业做完，周末可以玩儿两个小时，平时只能玩儿半个小时。小刚同意了。',q:'平时小刚可以玩儿多长时间？',opts:['一个小时','半个小时','两个小时'],a:1,vi:'→ Ngày thường Tiểu Cương được chơi bao lâu?',why:'“平时只能玩儿半个小时”. Hai tiếng là của cuối tuần, một tiếng là thói quen trước đây.'},
{t:'mc',ctx:'昨天我在地铁上看到一个有意思的人，他一直低着头看手机，结果坐过了三站。后来他给公司打电话，说自己会晚到。从那以后，我在地铁上很少看手机了。',q:'那个人为什么坐过站？',opts:['一直在看手机','睡着了','不认识路'],a:0,vi:'Hôm qua trên tàu điện ngầm tôi thấy một người rất thú vị, anh ta cứ cúi đầu xem điện thoại, kết quả đi quá ba ga. Sau đó anh gọi cho công ty nói sẽ đến muộn. Từ đó về sau tôi ít xem điện thoại trên tàu. → Vì sao người đó đi quá ga?',why:'“一直低着头看手机，结果坐过了三站” cho biết nguyên nhân là mải xem điện thoại.'},
{t:'mc',ctx:'昨天我在地铁上看到一个有意思的人，他一直低着头看手机，结果坐过了三站。后来他给公司打电话，说自己会晚到。从那以后，我在地铁上很少看手机了。',q:'“我”后来怎么了？',opts:['坐过了三站','经常迟到','很少看手机了'],a:2,vi:'→ Sau đó “tôi” thế nào?',why:'“从那以后，我在地铁上很少看手机了”. Đi quá ba ga là chuyện của người kia.'}
]}
],
W:[
{t:'Phần 1',d:'Sắp xếp các từ cho sẵn thành câu hoàn chỉnh.',items:[
{t:'order',words:['我的手机','被','弟弟','弄坏了'],a:['我的手机被弟弟弄坏了。'],vi:'Điện thoại của tôi bị em trai làm hỏng rồi.',why:'Câu bị động: chủ ngữ + 被 + người gây ra + động từ. “被弟弟” đứng trước “弄坏了”.'},
{t:'order',words:['请','你','把','电脑','关上'],a:['请你把电脑关上。'],vi:'Làm ơn tắt máy tính giúp tôi.',why:'Câu chữ “把”: 把 + tân ngữ + động từ kèm kết quả. “请你” mở đầu câu cầu khiến.'},
{t:'order',words:['这个软件','对','很有帮助','学习汉语'],a:['这个软件对学习汉语很有帮助。'],vi:'Phần mềm này rất có ích cho việc học tiếng Trung.',why:'Cấu trúc “对…有帮助”: “对学习汉语” đứng trước “很有帮助”.'},
{t:'order',words:['妈妈','给我','一条短信','发了'],a:['妈妈给我发了一条短信。'],vi:'Mẹ đã gửi cho tôi một tin nhắn.',why:'Trật tự: chủ ngữ + 给 + người nhận + động từ + 了 + số lượng + tân ngữ.'},
{t:'order',words:['你','网上','可以','订','在','机票'],a:['你可以在网上订机票。','你在网上可以订机票。'],vi:'Bạn có thể đặt vé máy bay trên mạng.',why:'Cụm chỉ nơi chốn “在网上” đứng trước động từ “订”. Trợ động từ “可以” có thể đứng trước hoặc sau cụm này.'}
]},
{t:'Phần 2',d:'Dựa vào pinyin, viết chữ Hán còn thiếu.',items:[
{t:'fill',q:'我的手机号{}（mǎ）你记一下。',a:'码',vi:'Số điện thoại của tôi, bạn ghi nhớ nhé.',why:'“号码” nghĩa là con số, số hiệu. Chữ “码” có bộ 石 bên trái.'},
{t:'fill',q:'请打{}（kāi）电脑。',a:'开',vi:'Làm ơn mở máy tính lên.',why:'“打开” là mở ra. Chữ “开” chỉ có bốn nét.'},
{t:'fill',q:'她给我发了一条短{}（xìn）。',a:'信',vi:'Cô ấy gửi cho tôi một tin nhắn.',why:'“短信” là tin nhắn ngắn. Chữ “信” gồm bộ 亻 và chữ 言.'},
{t:'fill',q:'这个问题很{}（jiǎn）单。',a:'简',vi:'Câu hỏi này rất đơn giản.',why:'“简单” nghĩa là đơn giản. Chữ “简” có bộ 竹 phía trên.'},
{t:'fill',q:'我想给朋友打个电{}（huà）。',a:'话',vi:'Tôi muốn gọi điện cho bạn.',why:'“电话” là điện thoại. Chữ “话” có bộ 讠 bên trái.'}
]}
],
S:[
{t:'Phần 1',d:'Nghe và lặp lại câu.',items:[
{t:'speak',kind:'repeat',say:'我的手机放在桌子上，你看见了吗？',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'我的手机放在桌子上，你看见了吗？',keys:[],vi:'Điện thoại của tôi để trên bàn, bạn có thấy không?',why:'Lên giọng ở cuối câu với “吗”, đọc rõ “手机” và “桌子”.'},
{t:'speak',kind:'repeat',say:'请把你的电子邮件地址告诉我。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'请把你的电子邮件地址告诉我。',keys:[],vi:'Làm ơn cho tôi biết địa chỉ email của bạn.',why:'Chú ý cấu trúc “把” và đọc rõ “电子邮件”.'},
{t:'speak',kind:'repeat',say:'这台电脑用了三年，还是很好用。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'这台电脑用了三年，还是很好用。',keys:[],vi:'Máy tính này dùng ba năm rồi mà vẫn rất tốt.',why:'Nhấn nhẹ vào “还是”, ngắt nhịp sau “三年”.'},
{t:'speak',kind:'repeat',say:'他一边走路，一边看手机，这样不安全。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'他一边走路，一边看手机，这样不安全。',keys:[],vi:'Anh ấy vừa đi vừa xem điện thoại, như vậy không an toàn.',why:'Hai “一边” đọc đều nhịp nhau, “不安全” có thanh 4 ở “不” đổi thành thanh 2.'},
{t:'speak',kind:'repeat',say:'今天网络特别慢，我打不开这个网站。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'今天网络特别慢，我打不开这个网站。',keys:[],vi:'Hôm nay mạng đặc biệt chậm, tôi không mở được trang web này.',why:'Đọc rõ “网络” và “网站”, kết cấu “打不开” là bổ ngữ khả năng.'}
]},
{t:'Phần 2',d:'Nghe câu hỏi và trả lời ngắn.',items:[
{t:'speak',kind:'answer',say:'你有手机吗？你一般用手机做什么？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我有手机，我一般用它打电话、听音乐和看新闻。',keys:['手机','用','看'],vi:'Bạn có điện thoại không? Bạn thường dùng điện thoại làm gì?',why:'Trả lời đủ hai ý: có hay không, rồi liệt kê việc hay làm.'},
{t:'speak',kind:'answer',say:'你常常给朋友打电话还是发信息？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我常常发微信，因为很方便。',keys:['发','微信','方便'],vi:'Bạn thường gọi điện hay nhắn tin cho bạn bè?',why:'Câu hỏi lựa chọn “A还是B”, cần chọn một vế và có thể nêu lý do.'},
{t:'speak',kind:'answer',say:'你每天上网多长时间？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我每天上网两个小时左右。',keys:['上网','小时'],vi:'Mỗi ngày bạn lên mạng bao lâu?',why:'“多长时间” hỏi khoảng thời gian, trả lời bằng số + 个小时.'},
{t:'speak',kind:'answer',say:'你的手机是什么颜色的？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我的手机是黑色的。',keys:['手机','色'],vi:'Điện thoại của bạn màu gì?',why:'Dùng mẫu “我的…是…色的”.'},
{t:'speak',kind:'answer',say:'你的生日是几月几号？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我的生日是五月二十号。',keys:['生日','月','号'],vi:'Sinh nhật bạn là ngày mấy tháng mấy?',why:'Nói tháng trước, ngày sau: 月 rồi 号.'}
]},
{t:'Phần 3',d:'Trả lời câu hỏi mở về chủ đề quen thuộc (câu hỏi hiện trên màn hình).',items:[
{t:'speak',kind:'open',say:'请说说你为什么喜欢用手机。',show:'请说说你为什么喜欢用手机。',q:'Nói khoảng 2-3 câu, có nêu lý do.',model:'我喜欢用手机，因为它很方便。我可以用手机和朋友聊天，也可以看新闻、听音乐。',keys:['因为','方便','朋友'],vi:'Hãy nói vì sao bạn thích dùng điện thoại.',why:'Dùng “因为” nêu lý do, rồi cho 1-2 ví dụ cụ thể.'},
{t:'speak',kind:'open',say:'请介绍一下你的电脑或者手机。',show:'请介绍一下你的电脑或者手机。',q:'Nói khoảng 2-3 câu.',model:'我的手机是去年买的，是白色的。它的照相功能特别好，我很喜欢。',keys:['手机','买','喜欢'],vi:'Hãy giới thiệu máy tính hoặc điện thoại của bạn.',why:'Nêu thời gian mua, màu sắc, rồi nhận xét ưu điểm.'},
{t:'speak',kind:'open',say:'如果你的手机坏了，你会怎么办？',show:'如果你的手机坏了，你会怎么办？',q:'Nói khoảng 2-3 câu.',model:'如果我的手机坏了，我会先自己看一看。要是还不行，我就去商店修。',keys:['如果','修','商店'],vi:'Nếu điện thoại của bạn hỏng, bạn sẽ làm thế nào?',why:'Dùng “如果…就…” để nêu giả thiết và cách xử lý.'},
{t:'speak',kind:'open',say:'请说说你最好的朋友。',show:'请说说你最好的朋友。',q:'Nói khoảng 2-3 câu.',model:'我最好的朋友叫小英。她又聪明又热情，我们常常一起去吃饭。',keys:['朋友','叫','一起'],vi:'Hãy nói về người bạn tốt nhất của bạn.',why:'Nêu tên, đặc điểm tính cách, rồi hoạt động hai người hay làm.'},
{t:'speak',kind:'open',say:'你打算怎么过这个周末？',show:'你打算怎么过这个周末？',q:'Nói khoảng 2-3 câu.',model:'这个周末我打算在家休息。下午去超市买东西，晚上和朋友一起看电影。',keys:['周末','打算','朋友'],vi:'Bạn định trải qua cuối tuần này như thế nào?',why:'Dùng “打算” + kế hoạch, sắp theo thứ tự thời gian.'}
]}
]
});
