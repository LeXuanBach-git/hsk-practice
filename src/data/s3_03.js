window.EXS=window.EXS||{3:[],4:[]};
EXS[3].push({
L:[
{t:'Phần 1',d:'Nghe một đoạn ngắn, xác định câu cho sẵn đúng hay sai.',items:[
{t:'mc',tf:1,say:'明天上午八点考试，请大家不要迟到，也别忘了带笔。',q:'明天的考试在上午。',opts:['Đúng','Sai'],a:0,vi:'Tám giờ sáng mai thi, mọi người đừng đến muộn, cũng đừng quên mang bút. → Kỳ thi ngày mai diễn ra vào buổi sáng.',why:'“明天上午八点考试” khớp với câu cho sẵn nên là Đúng.'},
{t:'mc',tf:1,say:'这次数学考试很难，我只做完了一半题。',q:'他做完了所有的题。',opts:['Đúng','Sai'],a:1,vi:'Bài thi toán lần này rất khó, tôi chỉ làm xong một nửa số câu. → Anh ấy làm xong tất cả các câu.',why:'“只做完了一半” nghĩa là mới làm được một nửa, trái với “所有的题” nên là Sai.'},
{t:'mc',tf:1,say:'老师说下个星期三开家长会，希望每个同学的爸爸或者妈妈都能来。',q:'家长会在星期五开。',opts:['Đúng','Sai'],a:1,vi:'Thầy nói thứ Tư tuần sau họp phụ huynh, hy vọng bố hoặc mẹ của mỗi bạn đều có thể đến. → Họp phụ huynh vào thứ Sáu.',why:'Đoạn nghe nói “星期三” (thứ Tư), không phải “星期五” nên là Sai.'},
{t:'mc',tf:1,say:'我们学校有两个图书馆，一个在教学楼旁边，一个在宿舍后面。',q:'学校里有两个图书馆。',opts:['Đúng','Sai'],a:0,vi:'Trường chúng tôi có hai thư viện, một cái cạnh tòa nhà giảng đường, một cái phía sau ký túc xá. → Trong trường có hai thư viện.',why:'“两个图书馆” khớp với câu cho sẵn nên là Đúng.'},
{t:'mc',tf:1,say:'小李每天晚上在教室复习到十点，可是今天他感冒了，很早就回宿舍了。',q:'小李今天晚上复习到十点。',opts:['Đúng','Sai'],a:1,vi:'Tiểu Lý mỗi tối ôn bài ở lớp đến 10 giờ, nhưng hôm nay cậu bị cảm nên về ký túc xá rất sớm. → Tối nay Tiểu Lý ôn bài đến 10 giờ.',why:'Đó là thói quen hằng ngày, còn hôm nay “很早就回宿舍了” nên câu cho sẵn là Sai.'},
{t:'mc',tf:1,say:'这次汉语考试我考了九十五分，妈妈知道以后很高兴。',q:'妈妈很高兴。',opts:['Đúng','Sai'],a:0,vi:'Lần thi tiếng Trung này tôi được 95 điểm, mẹ biết xong rất vui. → Mẹ rất vui.',why:'“妈妈知道以后很高兴” khớp với câu cho sẵn nên là Đúng.'},
{t:'mc',tf:1,say:'我的同桌不喜欢跑步，他最喜欢打篮球。',q:'他的同桌喜欢跑步。',opts:['Đúng','Sai'],a:1,vi:'Bạn cùng bàn của tôi không thích chạy bộ, cậu ấy thích chơi bóng rổ nhất. → Bạn cùng bàn thích chạy bộ.',why:'Đoạn nghe nói “不喜欢跑步” nên câu cho sẵn là Sai.'},
{t:'mc',tf:1,say:'昨天晚上我先看了一个小时电视，然后才开始写作业。',q:'他先看电视，后写作业。',opts:['Đúng','Sai'],a:0,vi:'Tối qua tôi xem ti vi một tiếng trước, rồi mới bắt đầu làm bài tập. → Anh ấy xem ti vi trước, làm bài tập sau.',why:'“先…然后才…” cho biết thứ tự: xem ti vi rồi mới làm bài tập, nên là Đúng.'},
{t:'mc',tf:1,say:'明天去公园的路上可能会下雨，所以老师让我们都带一把伞。',q:'老师让学生带伞。',opts:['Đúng','Sai'],a:0,vi:'Ngày mai trên đường đi công viên có thể mưa, nên thầy bảo chúng tôi ai cũng mang một chiếc ô. → Thầy bảo học sinh mang ô.',why:'“老师让我们都带一把伞” khớp với câu cho sẵn nên là Đúng.'},
{t:'mc',tf:1,say:'我的词典借给同学了，他说下个星期才能还给我。',q:'词典现在在他这儿。',opts:['Đúng','Sai'],a:1,vi:'Từ điển của tôi cho bạn mượn rồi, bạn nói tuần sau mới trả. → Hiện giờ từ điển đang ở chỗ anh ấy.',why:'Từ điển đã cho bạn mượn, tuần sau mới trả, nên hiện không ở chỗ anh ấy. Câu cho sẵn là Sai.'}
]},
{t:'Phần 2',d:'Nghe đoạn hội thoại ngắn, chọn đáp án đúng.',items:[
{t:'mc',say:'男：你的作业写完了吗？\n女：还差一点儿，作文还没写。',q:'女的还没做什么？',opts:['数学作业','写作文','看书'],a:1,vi:'Nam: Bài tập của bạn làm xong chưa? Nữ: Còn thiếu một chút, bài văn chưa viết. → Người nữ chưa làm gì?',why:'Cô ấy nói “作文还没写”. Bài tập toán và đọc sách không được nhắc đến.'},
{t:'mc',say:'女：考试几点开始？\n男：九点，你八点半到教室就行。',q:'考试几点开始？',opts:['九点','八点半','十点'],a:0,vi:'Nữ: Mấy giờ bắt đầu thi? Nam: 9 giờ, bạn 8 rưỡi đến phòng học là được. → Mấy giờ bắt đầu thi?',why:'Giờ thi là “九点”. “八点半” chỉ là giờ nên có mặt ở lớp, đây là bẫy.'},
{t:'mc',say:'男：你怎么去学校？\n女：以前坐公共汽车，现在搬家了，走路就能到。',q:'女的现在怎么去学校？',opts:['坐公共汽车','骑自行车','走路'],a:2,vi:'Nam: Bạn đến trường bằng gì? Nữ: Trước đây đi xe buýt, giờ chuyển nhà rồi, đi bộ là tới. → Bây giờ người nữ đến trường bằng gì?',why:'“以前” là việc cũ (xe buýt), còn “现在…走路就能到” mới là hiện tại. Không nhắc đến xe đạp.'},
{t:'mc',say:'女：这次考试你考得怎么样？\n男：数学不错，可是英语没考好。',q:'男的哪门课没考好？',opts:['数学','英语','语文'],a:1,vi:'Nữ: Lần thi này bạn thi thế nào? Nam: Toán khá tốt, nhưng tiếng Anh thi không tốt. → Người nam thi không tốt môn nào?',why:'Từ “可是” báo hiệu ý chính: “英语没考好”. Toán thi tốt, ngữ văn không được nhắc đến.'},
{t:'mc',say:'女：这个杯子多少钱？\n男：十五块，两个二十五块。',q:'买两个杯子多少钱？',opts:['二十五块','三十块','十五块'],a:0,vi:'Nữ: Cái cốc này bao nhiêu? Nam: 15 tệ, hai cái 25 tệ. → Mua hai cái cốc hết bao nhiêu tiền?',why:'Người nam nói rõ “两个二十五块”. 15 tệ là giá một cái, 30 tệ là tự nhân đôi nên sai.'},
{t:'mc',say:'男：我们去看电影吧？\n女：我明天有汉语考试，得复习，看完考试再去吧。',q:'女的为什么不去？',opts:['不喜欢电影','没有钱','要复习'],a:2,vi:'Nam: Mình đi xem phim nhé? Nữ: Mai tôi có thi tiếng Trung, phải ôn bài, thi xong rồi đi. → Vì sao người nữ không đi?',why:'Lý do là “得复习” vì có kỳ thi. Cô ấy không nói không thích phim hay hết tiền.'},
{t:'mc',say:'女：你的笔借我用一下，好吗？\n男：给你，用完还给我。',q:'男的让女的做什么？',opts:['把笔送给他','用完后还笔','去买一支笔'],a:1,vi:'Nữ: Cho tôi mượn bút dùng chút được không? Nam: Đây, dùng xong trả lại tôi. → Người nam bảo người nữ làm gì?',why:'“用完还给我” nghĩa là dùng xong phải trả lại. Đây là cho mượn, không phải tặng.'},
{t:'mc',say:'男：老师，我明天不能来上课了。\n女：怎么了？\n男：我要去机场接爸爸。',q:'男的明天为什么不上课？',opts:['生病了','去考试','去接爸爸'],a:2,vi:'Nam: Thưa cô, mai em không đến lớp được. Nữ: Sao vậy? Nam: Em phải ra sân bay đón bố. → Vì sao mai người nam không đi học?',why:'Lý do được nói ở câu cuối: “去机场接爸爸”. Bệnh và thi không được nhắc đến.'},
{t:'mc',say:'女：这个周末你打算做什么？\n男：先在家打扫房间，然后给奶奶打电话。',q:'男的周末先做什么？',opts:['打扫房间','给奶奶打电话','出去玩儿'],a:0,vi:'Nữ: Cuối tuần này bạn định làm gì? Nam: Trước tiên ở nhà dọn phòng, rồi gọi điện cho bà. → Cuối tuần người nam làm gì trước?',why:'“先” chỉ việc làm trước: “打扫房间”. Gọi điện cho bà là việc làm sau “然后”.'},
{t:'mc',say:'男：你的新同事怎么样？\n女：他很热情，常常帮助我。',q:'女的觉得新同事怎么样？',opts:['很安静','很热情','很累'],a:1,vi:'Nam: Đồng nghiệp mới của bạn thế nào? Nữ: Anh ấy rất nhiệt tình, thường giúp đỡ tôi. → Người nữ thấy đồng nghiệp mới thế nào?',why:'Từ khóa “很热情”. Không có chi tiết nói anh ấy ít nói hay mệt.'}
]},
{t:'Phần 3',d:'Nghe hội thoại hoặc đoạn văn dài hơn, chọn đáp án đúng.',items:[
{t:'mc',say:'男：小红，你的汉语考试准备得怎么样了？\n女：词语都记住了，就是听力还不太好。\n男：那你每天听半个小时录音吧，我以前就是这样练的。',q:'男的建议女的做什么？',opts:['多写汉字','找老师帮忙','每天听录音'],a:2,vi:'Nam: Tiểu Hồng, bạn chuẩn bị thi tiếng Trung đến đâu rồi? Nữ: Từ vựng nhớ hết rồi, chỉ là nghe còn chưa tốt. Nam: Vậy mỗi ngày bạn nghe băng nửa tiếng đi, trước đây tôi cũng luyện như vậy. → Người nam khuyên người nữ làm gì?',why:'Người nữ yếu phần nghe nên người nam khuyên “每天听半个小时录音”. Viết chữ và nhờ thầy không được nhắc đến.'},
{t:'mc',say:'我们班有二十个学生，十二个男生，八个女生。上个月来了一位新老师，她教我们音乐，大家都很喜欢她。',q:'班里有多少个女生？',opts:['八个','十二个','二十个'],a:0,vi:'Lớp chúng tôi có 20 học sinh, 12 nam, 8 nữ. Tháng trước có một cô giáo mới đến, cô dạy chúng tôi âm nhạc, mọi người đều rất thích cô. → Trong lớp có bao nhiêu bạn nữ?',why:'“八个女生” là đáp án. 12 là số nam, 20 là tổng số học sinh.'},
{t:'mc',say:'男：你今天怎么这么高兴？\n女：我汉语考试得了第一名！\n男：太好了，今天晚上我请你吃饭吧。\n女：不用，我请你，谢谢你上个月帮我复习。',q:'今天晚上谁请客？',opts:['男的','女的','老师'],a:1,vi:'Nam: Hôm nay sao bạn vui thế? Nữ: Tôi thi tiếng Trung được hạng nhất! Nam: Tuyệt quá, tối nay tôi mời bạn ăn cơm. Nữ: Không cần, tôi mời bạn, cảm ơn bạn tháng trước giúp tôi ôn bài. → Tối nay ai mời?',why:'Người nam đề nghị mời nhưng người nữ từ chối “不用” và nói “我请你”, nên cuối cùng người nữ mời.'},
{t:'mc',say:'我弟弟今年上小学三年级。他每天七点出门，走路去学校，下午四点半回家。回家以后，他先吃水果，然后做作业。',q:'弟弟回家以后先做什么？',opts:['做作业','看电视','吃水果'],a:2,vi:'Em trai tôi năm nay học lớp 3 tiểu học. Mỗi ngày 7 giờ cậu ra khỏi nhà, đi bộ đến trường, 4 rưỡi chiều về nhà. Về nhà, cậu ăn trái cây trước, rồi mới làm bài tập. → Về nhà em trai làm gì trước?',why:'“先吃水果，然后做作业”: ăn trái cây trước, làm bài tập sau. Xem ti vi không được nhắc đến.'},
{t:'mc',say:'女：喂，你到学校了吗？\n男：还没有，路上堵车，我可能要晚十分钟。\n女：没关系，老师还没来呢。',q:'男的为什么会晚到？',opts:['忘了带书','路上堵车','起得太晚'],a:1,vi:'Nữ: A lô, bạn đến trường chưa? Nam: Chưa, trên đường kẹt xe, chắc sẽ muộn mười phút. Nữ: Không sao, thầy giáo cũng chưa đến. → Vì sao người nam sẽ đến muộn?',why:'Lý do nói rõ là “路上堵车”. Quên sách và dậy muộn không được nhắc đến.'},
{t:'mc',say:'男：妈妈，我想学游泳。\n女：好啊，可是你的作业怎么办？\n男：我保证先写完作业再去。\n女：好，星期六下午我带你去。',q:'星期六下午他们去做什么？',opts:['去游泳','去写作业','去买东西'],a:0,vi:'Nam: Mẹ ơi, con muốn học bơi. Nữ: Được, nhưng bài tập thì sao? Nam: Con hứa làm xong bài tập rồi mới đi. Nữ: Được, chiều thứ Bảy mẹ đưa con đi. → Chiều thứ Bảy họ đi làm gì?',why:'Chủ đề xuyên suốt là học bơi, mẹ nói “我带你去” nghĩa là đưa đi bơi. Bài tập làm trước, không phải việc buổi chiều thứ Bảy.'},
{t:'mc',say:'我的汉语老师姓王，她很热情，说话也很清楚。如果我们听不懂，她会再说一遍，直到我们明白为止。',q:'听不懂的时候，王老师会怎么做？',opts:['很生气','给我们看书','再说一遍'],a:2,vi:'Cô giáo tiếng Trung của tôi họ Vương, cô rất nhiệt tình, nói cũng rất rõ ràng. Nếu chúng tôi nghe không hiểu, cô sẽ nói lại một lần nữa cho đến khi chúng tôi hiểu. → Khi nghe không hiểu, cô Vương làm gì?',why:'“她会再说一遍” là đáp án. Không có chi tiết cô tức giận hay cho xem sách.'},
{t:'mc',say:'女：你的手机怎么又没电了？\n男：我昨天晚上玩儿游戏玩到很晚，忘了充电。\n女：明天要考试，你今天晚上早点儿睡吧。',q:'男的手机为什么没电？',opts:['坏了','忘了充电','借给朋友了'],a:1,vi:'Nữ: Sao điện thoại của bạn lại hết pin rồi? Nam: Tối qua tôi chơi game đến khuya, quên sạc. Nữ: Mai thi rồi, tối nay bạn ngủ sớm đi. → Vì sao điện thoại người nam hết pin?',why:'Anh ấy nói “忘了充电” (quên sạc pin). Hỏng máy và cho mượn không được nhắc đến.'},
{t:'mc',say:'男：请问，图书馆几点关门？\n女：平时晚上九点，周末只开到下午五点。\n男：那我星期天下午四点去还书可以吗？\n女：可以。',q:'周末图书馆几点关门？',opts:['下午五点','晚上九点','下午四点'],a:0,vi:'Nam: Xin hỏi thư viện mấy giờ đóng cửa? Nữ: Ngày thường 9 giờ tối, cuối tuần chỉ mở đến 5 giờ chiều. Nam: Vậy chủ nhật 4 giờ chiều tôi đến trả sách được không? Nữ: Được. → Cuối tuần thư viện mấy giờ đóng cửa?',why:'“周末只开到下午五点”. 9 giờ tối là ngày thường, 4 giờ chiều là giờ người nam định đến.'},
{t:'mc',say:'今天是我上大学的第一天。教室很大，同学们都很友好，一个女同学还带我去了食堂。我觉得这里的生活会很有意思。',q:'谁带“我”去了食堂？',opts:['老师','一个男同学','一个女同学'],a:2,vi:'Hôm nay là ngày đầu tiên tôi học đại học. Phòng học rất rộng, các bạn đều rất thân thiện, một bạn nữ còn dẫn tôi đi nhà ăn. Tôi thấy cuộc sống ở đây sẽ rất thú vị. → Ai dẫn “tôi” đến nhà ăn?',why:'Đoạn văn nói “一个女同学还带我去了食堂”. Giáo viên và bạn nam không được nhắc đến.'}
]}
],
R:[
{t:'Phần 1',d:'Chọn từ thích hợp điền vào chỗ trống.',items:[
{t:'mc',q:'考试前，我们要把课文（　）一遍。',opts:['复习','关','送'],a:0,vi:'Trước khi thi, chúng ta phải ôn lại bài khóa một lượt.',why:'“复习课文” là ôn lại bài. “关” (đóng) và “送” (tặng, tiễn) không hợp với “课文”.'},
{t:'mc',q:'老师，我有一个问题想（　）您。',opts:['听','问','换'],a:1,vi:'Thưa thầy, em có một câu hỏi muốn hỏi thầy.',why:'“问您问题” là hỏi thầy. “听” (nghe) và “换” (đổi) không đi với “问题” và “您” theo nghĩa này.'},
{t:'mc',q:'他不但很聪明，（　）很努力。',opts:['比','把','还'],a:2,vi:'Cậu ấy không những rất thông minh, mà còn rất chăm chỉ.',why:'“不但…还…” là cặp từ tăng tiến. “比” dùng để so sánh, “把” dùng trong câu chữ “把”.'},
{t:'mc',q:'（　）明天有考试，我今天晚上不能出去玩儿。',opts:['虽然','但是','因为'],a:2,vi:'Vì ngày mai có thi nên tối nay tôi không thể ra ngoài chơi.',why:'Vế sau là kết quả, vế đầu nêu nguyên nhân nên dùng “因为”. “虽然” cần có “但是” ở vế sau, “但是” không đứng đầu câu như vậy.'},
{t:'mc',q:'这次作业不多，你半个小时就能做（　）。',opts:['到','完','开'],a:1,vi:'Bài tập lần này không nhiều, bạn nửa tiếng là làm xong.',why:'“做完” là làm xong, kết quả hoàn thành. “做到” và “做开” không hợp nghĩa ở đây.'},
{t:'mc',q:'他数学考得很好，英语（　）不错。',opts:['再','才','也'],a:2,vi:'Cậu ấy thi toán rất tốt, tiếng Anh cũng khá.',why:'“也” biểu thị điều tương tự, nghĩa là “cũng”. “再” chỉ lặp lại trong tương lai, “才” chỉ mới, vừa mới nên không hợp.'},
{t:'mc',q:'这个词我不明白，你能（　）我解释一下吗？',opts:['离','给','比'],a:1,vi:'Từ này tôi không hiểu, bạn có thể giải thích cho tôi một chút không?',why:'“给我解释” là giải thích cho tôi, “给” dẫn ra đối tượng nhận. “离” (cách) và “比” (so với) không hợp.'},
{t:'mc',q:'学校（　）我家很近，走路十分钟就到。',opts:['离','从','往'],a:0,vi:'Trường cách nhà tôi rất gần, đi bộ mười phút là tới.',why:'“A 离 B 很近” chỉ khoảng cách giữa hai nơi. “从” và “往” chỉ điểm xuất phát và hướng, không đi với “很近” trong cấu trúc này.'},
{t:'mc',q:'你别说话，他（　）看书呢。',opts:['刚才','已经','正在'],a:2,vi:'Bạn đừng nói chuyện, cậu ấy đang đọc sách đấy.',why:'“正在…呢” diễn tả hành động đang diễn ra. “刚才” (vừa nãy) và “已经” (đã) không đi với “呢” kiểu này.'},
{t:'mc',q:'请把你的名字写在这张纸（　）。',opts:['里','下','上'],a:2,vi:'Hãy viết tên của bạn lên tờ giấy này.',why:'Viết trên bề mặt giấy nên dùng “纸上”. “纸里” (trong giấy) và “纸下” (dưới giấy) không hợp nghĩa.'}
]},
{t:'Phần 2',d:'Chọn câu trả lời hợp lý nhất cho câu cho sẵn.',items:[
{t:'mc',q:'你觉得这次汉语考试难吗？',opts:['不太难，我大部分都会做。','我在学校考试。','明天九点开始。'],a:0,vi:'Bạn thấy kỳ thi tiếng Trung lần này có khó không? → Không khó lắm, phần lớn tôi đều làm được.',why:'Câu hỏi hỏi nhận xét về độ khó, chỉ đáp án A đánh giá độ khó của bài thi.'},
{t:'mc',q:'这道题你会做吗？',opts:['考试在教室里。','会，我给你讲一讲。','是我的同学。'],a:1,vi:'Câu này bạn có làm được không? → Được, để tôi giảng cho bạn.',why:'Câu hỏi “会…吗” cần đáp “会” hoặc “不会”. Hai đáp án còn lại không trả lời câu hỏi.'},
{t:'mc',q:'你的成绩怎么样？',opts:['我是三年级学生。','我的老师很高。','还可以，比上次进步了。'],a:2,vi:'Thành tích của bạn thế nào? → Cũng được, tiến bộ hơn lần trước.',why:'“成绩怎么样” hỏi kết quả học tập, nên đáp án C nêu nhận xét về điểm số.'},
{t:'mc',q:'老师，我可以进来吗？',opts:['请进，快坐下吧。','不用谢。','我不认识他。'],a:0,vi:'Thưa thầy, em vào được không ạ? → Mời vào, ngồi xuống nhanh nào.',why:'Câu xin phép vào lớp cần được đồng ý, “请进” là câu đáp phù hợp.'},
{t:'mc',q:'你周末为什么不出去玩儿？',opts:['我去过两次了。','因为我得准备下周的考试。','出去玩儿很好。'],a:1,vi:'Cuối tuần sao bạn không ra ngoài chơi? → Vì tôi phải chuẩn bị cho kỳ thi tuần sau.',why:'“为什么” hỏi lý do, nên đáp án B bắt đầu bằng “因为” là câu trả lời đúng.'},
{t:'mc',q:'祝你考个好成绩！',opts:['再见，慢走。','不客气，请坐。','谢谢，我会努力的。'],a:2,vi:'Chúc bạn thi được điểm cao! → Cảm ơn, mình sẽ cố gắng.',why:'Đáp lại lời chúc nên nói lời cảm ơn. “不客气” dùng đáp lại lời cảm ơn, không phải lời chúc.'},
{t:'mc',q:'这本词典是谁的？',opts:['是昨天买的。','是在书店里。','是我同学的。'],a:2,vi:'Quyển từ điển này là của ai? → Là của bạn học của tôi.',why:'“是谁的” hỏi chủ sở hữu, đáp án C nêu người sở hữu.'},
{t:'mc',q:'你每天怎么去学校？',opts:['我骑自行车去。','我很喜欢学校。','学校很大。'],a:0,vi:'Mỗi ngày bạn đến trường bằng cách nào? → Tôi đi xe đạp.',why:'“怎么去” hỏi phương tiện, chỉ đáp án A nêu cách đi.'},
{t:'mc',q:'麻烦你帮我拿一下书包，好吗？',opts:['不用客气。','我不是老师。','好的，没问题。'],a:2,vi:'Phiền bạn cầm giúp tôi cái cặp sách được không? → Được, không vấn đề gì.',why:'Đây là lời nhờ giúp, cần đồng ý hoặc từ chối. “好的，没问题” là câu đồng ý.'},
{t:'mc',q:'明天的考试你准备好了吗？',opts:['还没有，我再复习一下。','对，他是我哥哥。','因为我很忙。'],a:0,vi:'Kỳ thi ngày mai bạn chuẩn bị xong chưa? → Chưa, tôi ôn thêm một chút.',why:'Câu hỏi “…了吗” cần đáp đã hoặc chưa. Chỉ A trả lời hợp lý.'}
]},
{t:'Phần 3',d:'Đọc đoạn văn, chọn đáp án đúng.',items:[
{t:'mc',ctx:'明天是学校的运动会，我们班有五个同学参加跑步比赛。我跑得不快，所以没有参加，我打算给同学们送水。老师说，比赛的结果不重要，大家玩儿得开心最重要。',q:'“我”为什么没参加跑步比赛？',opts:['跑得不快','生病了','没有时间'],a:0,vi:'Ngày mai là hội thao của trường, lớp chúng tôi có năm bạn tham gia chạy thi. Tôi chạy không nhanh nên không tham gia, tôi định mang nước cho các bạn. Thầy nói kết quả thi không quan trọng, mọi người chơi vui mới là quan trọng nhất. → Vì sao “tôi” không tham gia thi chạy?',why:'Đoạn văn nói “我跑得不快，所以没有参加”. Bệnh hoặc không có thời gian không được nhắc đến.'},
{t:'mc',ctx:'明天是学校的运动会，我们班有五个同学参加跑步比赛。我跑得不快，所以没有参加，我打算给同学们送水。老师说，比赛的结果不重要，大家玩儿得开心最重要。',q:'“我”明天打算做什么？',opts:['当老师','给同学们送水','在家休息'],a:1,vi:'→ Ngày mai “tôi” định làm gì?',why:'“我打算给同学们送水” nghĩa là định mang nước cho các bạn.'},
{t:'mc',ctx:'明天是学校的运动会，我们班有五个同学参加跑步比赛。我跑得不快，所以没有参加，我打算给同学们送水。老师说，比赛的结果不重要，大家玩儿得开心最重要。',q:'老师觉得什么最重要？',opts:['拿第一名','跑得快','玩儿得开心'],a:2,vi:'→ Thầy cho rằng điều gì quan trọng nhất?',why:'Thầy nói “玩儿得开心最重要”, còn kết quả thi thì “不重要”.'},
{t:'mc',ctx:'小刚是我的同学，他每天都是第一个到教室。他说早上的教室很安静，看书很舒服。可是今天他迟到了，因为他的自行车坏了，只好走路来学校。',q:'小刚平时怎么样？',opts:['常常迟到','最后一个走','第一个到教室'],a:2,vi:'Tiểu Cương là bạn học của tôi, ngày nào cậu cũng là người đầu tiên đến lớp. Cậu nói buổi sáng lớp học rất yên tĩnh, đọc sách rất dễ chịu. Nhưng hôm nay cậu đến muộn, vì xe đạp hỏng, đành đi bộ đến trường. → Bình thường Tiểu Cương thế nào?',why:'“每天都是第一个到教室” cho biết thói quen thường ngày. “迟到” chỉ là chuyện của hôm nay.'},
{t:'mc',ctx:'小刚是我的同学，他每天都是第一个到教室。他说早上的教室很安静，看书很舒服。可是今天他迟到了，因为他的自行车坏了，只好走路来学校。',q:'小刚今天为什么迟到？',opts:['自行车坏了','起床晚了','下雨了'],a:0,vi:'→ Hôm nay vì sao Tiểu Cương đến muộn?',why:'“因为他的自行车坏了” nêu rõ nguyên nhân.'},
{t:'mc',ctx:'小刚是我的同学，他每天都是第一个到教室。他说早上的教室很安静，看书很舒服。可是今天他迟到了，因为他的自行车坏了，只好走路来学校。',q:'小刚今天怎么来学校的？',opts:['骑自行车','走路','坐地铁'],a:1,vi:'→ Hôm nay Tiểu Cương đến trường bằng cách nào?',why:'“只好走路来学校” nghĩa là đành đi bộ, vì xe đạp hỏng.'},
{t:'mc',ctx:'我们学校有一个很大的图书馆，一共有三层。一层可以看报纸，二层借书，三层是自习室。考试前，三层的位子特别难找，所以我常常早上七点就到。',q:'在哪一层借书？',opts:['二层','一层','三层'],a:0,vi:'Trường chúng tôi có một thư viện rất lớn, tất cả có ba tầng. Tầng một có thể đọc báo, tầng hai mượn sách, tầng ba là phòng tự học. Trước kỳ thi, chỗ ngồi ở tầng ba đặc biệt khó tìm, nên tôi thường 7 giờ sáng đã đến. → Mượn sách ở tầng nào?',why:'“二层借书” là đáp án. Tầng một đọc báo, tầng ba tự học.'},
{t:'mc',ctx:'我们学校有一个很大的图书馆，一共有三层。一层可以看报纸，二层借书，三层是自习室。考试前，三层的位子特别难找，所以我常常早上七点就到。',q:'考试前“我”为什么去得很早？',opts:['想借很多书','要看报纸','三层的位子难找'],a:2,vi:'→ Trước kỳ thi vì sao “tôi” đến rất sớm?',why:'“三层的位子特别难找，所以…早上七点就到” nêu lý do là khó tìm chỗ ngồi.'},
{t:'mc',ctx:'李老师今年五十岁，教了三十年数学。她对学生很好，可是对作业的要求很高，写得不清楚的作业，她要我们重新写。很多同学觉得她要求太高了，可是毕业以后，大家都很谢谢她。',q:'李老师对什么要求很高？',opts:['吃饭','作业','运动'],a:1,vi:'Cô Lý năm nay 50 tuổi, đã dạy toán ba mươi năm. Cô đối xử với học sinh rất tốt, nhưng yêu cầu với bài tập rất cao, bài viết không rõ ràng cô bắt chúng tôi làm lại. Nhiều bạn thấy cô yêu cầu quá cao, nhưng sau khi tốt nghiệp ai cũng rất cảm ơn cô. → Cô Lý yêu cầu cao ở điều gì?',why:'“对作业的要求很高” là đáp án. Ăn cơm và vận động không được nhắc đến.'},
{t:'mc',ctx:'李老师今年五十岁，教了三十年数学。她对学生很好，可是对作业的要求很高，写得不清楚的作业，她要我们重新写。很多同学觉得她要求太高了，可是毕业以后，大家都很谢谢她。',q:'学生毕业以后怎么样？',opts:['都忘了老师','常常给老师写信','都很谢谢她'],a:2,vi:'→ Sau khi tốt nghiệp học sinh thế nào?',why:'Câu cuối nói “毕业以后，大家都很谢谢她”. Quên cô hay viết thư không được nhắc đến.'}
]}
],
W:[
{t:'Phần 1',d:'Sắp xếp các từ cho sẵn thành câu hoàn chỉnh.',items:[
{t:'order',words:['我','每天','学校','走路','去'],a:['我每天走路去学校。','每天我走路去学校。'],vi:'Mỗi ngày tôi đi bộ đến trường.',why:'Trật tự: chủ ngữ + thời gian + phương thức (走路) + động từ + nơi chốn. Từ chỉ thời gian đứng trước động từ.'},
{t:'order',words:['考试','比','这次','上次','难'],a:['这次考试比上次难。'],vi:'Kỳ thi lần này khó hơn lần trước.',why:'Câu so sánh: A + 比 + B + tính từ. A là “这次考试”, B là “上次”.'},
{t:'order',words:['老师','让','我们','作文','写','一篇'],a:['老师让我们写一篇作文。'],vi:'Thầy giáo bảo chúng tôi viết một bài văn.',why:'Câu kiêm ngữ: 让 + người + động từ + tân ngữ. “一篇” là lượng từ đứng trước “作文”.'},
{t:'order',words:['被','他','我的词典','借走了'],a:['我的词典被他借走了。'],vi:'Từ điển của tôi bị cậu ấy mượn đi rồi.',why:'Câu bị động: chủ thể bị tác động + 被 + người thực hiện + động từ.'},
{t:'order',words:['同学们','都','在','图书馆','看书'],a:['同学们都在图书馆看书。'],vi:'Các bạn học đều đang đọc sách ở thư viện.',why:'Phó từ “都” đứng trước giới từ “在”, rồi đến nơi chốn và động từ: 都 + 在 + 图书馆 + 看书.'}
]},
{t:'Phần 2',d:'Dựa vào pinyin, viết chữ Hán còn thiếu.',items:[
{t:'fill',q:'明天我要参加汉语{}（kǎo）试。',a:'考',vi:'Ngày mai tôi phải tham gia kỳ thi tiếng Trung.',why:'“考试” (kǎoshì) nghĩa là thi, kỳ thi. Chữ “考” có nét cong ở dưới.'},
{t:'fill',q:'她的成{}（jì）很好。',a:'绩',vi:'Thành tích của cô ấy rất tốt.',why:'“成绩” (chéngjì) là thành tích, điểm số. Chữ “绩” có bộ 纟 bên trái.'},
{t:'fill',q:'请把作{}（yè）交给老师。',a:'业',vi:'Xin hãy nộp bài tập cho thầy giáo.',why:'“作业” (zuòyè) là bài tập. Chữ “业” là chữ nhiều nét thẳng, dễ nhớ.'},
{t:'fill',q:'今天下午有两节{}（kè）。',a:'课',vi:'Chiều nay có hai tiết học.',why:'“课” (kè) là tiết học, bài học. Chữ có bộ 讠 bên trái.'},
{t:'fill',q:'我们学校有一个很大的图{}（shū）馆。',a:'书',vi:'Trường chúng tôi có một thư viện rất lớn.',why:'“图书馆” (túshūguǎn) là thư viện. Chữ “书” chỉ có bốn nét.'}
]}
],
S:[
{t:'Phần 1',d:'Nghe và lặp lại câu.',items:[
{t:'speak',kind:'repeat',say:'我们明天上午有一场汉语考试。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'我们明天上午有一场汉语考试。',keys:[],vi:'Sáng mai chúng tôi có một kỳ thi tiếng Trung.',why:'Chú ý lượng từ “场” và đọc rõ “考试”.'},
{t:'speak',kind:'repeat',say:'老师说我这次考得比上次好。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'老师说我这次考得比上次好。',keys:[],vi:'Thầy nói lần này tôi thi tốt hơn lần trước.',why:'Cấu trúc so sánh với “比”, đọc rõ “比上次好”.'},
{t:'speak',kind:'repeat',say:'请把你的作业交给老师。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'请把你的作业交给老师。',keys:[],vi:'Xin hãy nộp bài tập của bạn cho thầy giáo.',why:'Câu chữ “把”, đọc rõ “作业” và “交给”.'},
{t:'speak',kind:'repeat',say:'图书馆里不能大声说话。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'图书馆里不能大声说话。',keys:[],vi:'Trong thư viện không được nói chuyện to.',why:'“不能” là không được phép, đọc rõ “大声”.'},
{t:'speak',kind:'repeat',say:'他每天晚上都在宿舍复习功课。',q:'Nghe rồi đọc lại đúng câu vừa nghe.',model:'他每天晚上都在宿舍复习功课。',keys:[],vi:'Mỗi tối cậu ấy đều ôn bài ở ký túc xá.',why:'Giữ nhịp đều, đọc rõ “宿舍” và “复习”.'}
]},
{t:'Phần 2',d:'Nghe câu hỏi và trả lời ngắn.',items:[
{t:'speak',kind:'answer',say:'你现在在哪儿学习？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我在河内的一所大学学习。',keys:['在','学习'],vi:'Bây giờ bạn học ở đâu?',why:'Dùng mẫu “我在…学习”, nêu tên trường hoặc thành phố.'},
{t:'speak',kind:'answer',say:'你最喜欢哪门课？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我最喜欢汉语课，因为老师很有意思。',keys:['喜欢','课'],vi:'Bạn thích môn học nào nhất?',why:'Dùng “最喜欢 + môn học”, có thể thêm “因为” để nêu lý do.'},
{t:'speak',kind:'answer',say:'考试以前你一般做什么？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我一般会复习课文，然后早点儿睡觉。',keys:['复习','睡觉'],vi:'Trước khi thi bạn thường làm gì?',why:'Nêu việc thường làm bằng “一般”, có thể nối hai việc bằng “然后”.'},
{t:'speak',kind:'answer',say:'你的学校离你家远吗？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'不太远，坐公共汽车二十分钟就到了。',keys:['远','分钟'],vi:'Trường bạn có xa nhà bạn không?',why:'Trả lời “远” hoặc “不远”, rồi nêu thời gian đi lại.'},
{t:'speak',kind:'answer',say:'你每天几点上课？',q:'Trả lời câu hỏi bằng 1-2 câu ngắn.',model:'我每天早上八点上课，十一点下课。',keys:['点','上课'],vi:'Mỗi ngày bạn mấy giờ vào học?',why:'Dùng mẫu “我每天…点上课”. Giờ đặt trước động từ.'}
]},
{t:'Phần 3',d:'Trả lời câu hỏi mở về chủ đề quen thuộc (câu hỏi hiện trên màn hình).',items:[
{t:'speak',kind:'open',say:'请说说你上一次考试的情况。',show:'请说说你上一次考试的情况。',q:'Nói khoảng 2-3 câu.',model:'我上个星期考了汉语。题不太难，我考了八十五分，我很高兴。',keys:['考','分','高兴'],vi:'Hãy nói về lần thi gần nhất của bạn.',why:'Nêu môn thi, độ khó, điểm số và cảm xúc, dùng “了” cho việc đã xảy ra.'},
{t:'speak',kind:'open',say:'请介绍一下你的学校。',show:'请介绍一下你的学校。',q:'Nói khoảng 2-3 câu.',model:'我的学校很大，有一个图书馆和两个食堂。老师们都很热情，同学们也很友好。',keys:['学校','老师','同学'],vi:'Hãy giới thiệu một chút về trường của bạn.',why:'Nêu quy mô và địa điểm trong trường, rồi nhận xét về thầy cô và bạn bè.'},
{t:'speak',kind:'open',say:'你觉得怎样才能学好汉语？',show:'你觉得怎样才能学好汉语？',q:'Nói khoảng 2-3 câu.',model:'我觉得每天都要听、说、读、写，也要多和中国人聊天。考试前还要多复习。',keys:['每天','多','复习'],vi:'Theo bạn làm thế nào mới học giỏi tiếng Trung?',why:'Nêu 2-3 cách học bằng “要” hoặc “多 + động từ”.'},
{t:'speak',kind:'open',say:'你喜欢跟同学一起学习，还是自己学习？为什么？',show:'你喜欢跟同学一起学习，还是自己学习？为什么？',q:'Nói khoảng 2-3 câu, có nêu lý do.',model:'我喜欢跟同学一起学习，因为有问题的时候可以互相帮助。自己学习有时候太安静了。',keys:['喜欢','因为','同学'],vi:'Bạn thích học cùng bạn hay tự học? Vì sao?',why:'Chọn một vế của “A还是B”, rồi dùng “因为” giải thích.'},
{t:'speak',kind:'open',say:'请说说你最好的朋友。',show:'请说说你最好的朋友。',q:'Nói khoảng 2-3 câu.',model:'我最好的朋友叫小明，他是我的同学。他很聪明，也很爱帮助别人，我们常常一起打篮球。',keys:['朋友','叫','常常'],vi:'Hãy nói về người bạn thân nhất của bạn.',why:'Nêu tên, quan hệ, tính cách, rồi một hoạt động hai người thường làm.'}
]}
]});
