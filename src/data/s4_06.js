window.EXS=window.EXS||{3:[],4:[]};
(function(){
var ins=function(r,w,p){var a=w.slice();a.splice(p,0,r);return a};
var tf=function(say,q,a,vi,why){return{t:'mc',tf:1,say:say,q:q,opts:['Đúng','Sai'],a:a,vi:vi,why:why}};
var lm=function(say,q,r,w,p,vi,why){return{t:'mc',say:say,q:q,opts:ins(r,w,p),a:p,vi:vi,why:why}};
var rd=function(ctx,q,r,w,p,vi,why){return{t:'mc',ctx:ctx,q:q,opts:ins(r,w,p),a:p,vi:vi,why:why}};
var cz=function(q,r,w,p,vi,why){return{t:'mc',q:q,opts:ins(r,w,p),a:p,vi:vi,why:why}};
var fl=function(ctx,r,w,p,vi,why){return{t:'mc',ctx:ctx,q:'Chọn câu thích hợp điền vào chỗ trống（　）。',opts:ins(r,w,p),a:p,vi:vi,why:why}};
var wr=function(q,model,vi,why){return{t:'write',q:q,model:model,vi:vi,why:why}};
var sp=function(kind,say,q,model,keys,vi,why,show){var o={t:'speak',kind:kind,say:say,q:q,model:model,keys:keys,vi:vi,why:why};if(show)o.show=show;return o};

var TA='女：老张，听说你去年开始每天早上打太极拳，效果怎么样？\n男：不错。以前我爬两层楼就喘，现在爬五层也没问题。\n女：那一次要打多长时间？\n男：四十分钟左右。刚开始我只能坚持十分钟，腿疼得厉害，现在习惯了。\n女：我也想学，你能教我吗？\n男：当然可以，明天早上六点，公园东门见。';
var TAv='Nữ: Lão Trương, nghe nói từ năm ngoái sáng nào ông cũng tập thái cực quyền, hiệu quả thế nào?\nNam: Khá tốt. Trước đây tôi leo hai tầng đã thở dốc, giờ leo năm tầng cũng không sao.\nNữ: Mỗi lần tập bao lâu?\nNam: Khoảng bốn mươi phút. Lúc mới đầu tôi chỉ kiên trì được mười phút, chân đau lắm, giờ quen rồi.\nNữ: Tôi cũng muốn học, ông dạy tôi được không?\nNam: Tất nhiên được, sáng mai 6 giờ, gặp ở cổng đông công viên.\n';
var TB='很多人认为周末多睡一会儿可以补回平时少睡的觉，其实这样做并不一定有用。如果周末睡得太晚，周一早上反而更难起床，人也会更累。专家建议，周末起床的时间最好和平时相差不超过一个小时，这样身体才能保持规律。';
var TBv='Nhiều người cho rằng cuối tuần ngủ thêm một lúc có thể bù lại giấc ngủ thiếu ngày thường, thật ra làm vậy chưa chắc có tác dụng. Nếu cuối tuần ngủ quá muộn, sáng thứ Hai lại càng khó dậy, người cũng mệt hơn. Chuyên gia khuyên giờ dậy cuối tuần tốt nhất chênh với ngày thường không quá một tiếng, như vậy cơ thể mới giữ được nền nếp.\n';
var TC='男：你的手机是新买的吧？看起来不错。\n女：是我妹妹送的生日礼物。不过我还不太会用，连照片怎么发给别人都不知道。\n男：很简单，我教你。先点这里，然后选照片，再选朋友的名字就行了。\n女：原来这么容易，谢谢你。';
var TCv='Nam: Điện thoại của cậu mới mua đúng không? Trông khá đấy.\nNữ: Em gái tặng quà sinh nhật. Nhưng tớ chưa biết dùng lắm, đến cả gửi ảnh cho người khác thế nào cũng không biết.\nNam: Đơn giản thôi, tớ chỉ cho. Bấm vào đây, rồi chọn ảnh, sau đó chọn tên bạn là xong.\nNữ: Hóa ra dễ vậy, cảm ơn cậu.\n';
var TD='小林在一家旅行社工作，每年有很多机会去不同的城市。他说这份工作最大的好处是可以看到各种各样的风景，但是也有麻烦：经常住酒店，吃不到家里的饭，有时候还会生病。所以他每次出门都会带一个小药箱，里面有感冒药和创可贴。';
var TDv='Tiểu Lâm làm ở một công ty du lịch, mỗi năm có nhiều cơ hội đi các thành phố khác nhau. Anh nói lợi ích lớn nhất của công việc này là được ngắm đủ loại phong cảnh, nhưng cũng có phiền toái: hay ở khách sạn, không được ăn cơm nhà, đôi khi còn bị ốm. Vì vậy mỗi lần ra ngoài anh đều mang một hộp thuốc nhỏ, trong đó có thuốc cảm và băng cá nhân.\n';

var L=[
{t:'Phần 1',d:'Nghe một đoạn ngắn (chỉ nghe một lần), xác định câu cho sẵn là Đúng hay Sai.',items:[
tf('医生让我每天至少喝八杯水，可是我常常忘记，所以现在手机上设了提醒。','他常常忘记喝水。',0,'Bác sĩ bảo tôi mỗi ngày uống ít nhất tám cốc nước, nhưng tôi hay quên, nên giờ đã đặt nhắc nhở trên điện thoại.\nCâu cho sẵn: Anh ấy hay quên uống nước.','“常常忘记” khớp với câu cho sẵn, việc đặt nhắc nhở là cách khắc phục. Nên Đúng.'),
tf('我以前每天晚上两点才睡，现在改成十一点睡觉，早上起床也不困了。','他现在还是很晚睡觉。',1,'Trước đây mỗi tối 2 giờ tôi mới ngủ, giờ đổi thành 11 giờ, buổi sáng dậy cũng không buồn ngủ nữa.\nCâu cho sẵn: Bây giờ anh ấy vẫn ngủ rất muộn.','“现在改成十一点睡觉” cho thấy đã đổi thói quen, trái với “还是很晚”. Nên Sai.'),
tf('这家饭馆的菜很好吃，就是价格有点儿贵，所以我们一个月只来一次。','他们常常来这家饭馆。',1,'Món ăn quán này rất ngon, chỉ là giá hơi đắt nên một tháng chúng tôi chỉ đến một lần.\nCâu cho sẵn: Họ thường đến quán này.','“一个月只来一次” là ít đến, không phải “常常”. Nên Sai.'),
tf('体检结果出来了，医生说我一切正常，只是有点儿胖，要多运动。','医生建议他多运动。',0,'Kết quả khám sức khỏe có rồi, bác sĩ nói tôi mọi thứ bình thường, chỉ hơi béo, cần vận động nhiều hơn.\nCâu cho sẵn: Bác sĩ khuyên anh ấy vận động nhiều hơn.','“要多运动” khớp với “建议多运动”. Nên Đúng.'),
tf('我昨天把钥匙忘在办公室了，回家以后只好给房东打电话。','他回家时没带钥匙。',0,'Hôm qua tôi để quên chìa khóa ở văn phòng, về nhà đành gọi điện cho chủ nhà.\nCâu cho sẵn: Lúc về nhà anh ấy không mang chìa khóa.','Chìa khóa để quên ở văn phòng nên về nhà không có chìa, phải gọi chủ nhà. Nên Đúng.'),
tf('小张每个星期三晚上去游泳，他说游泳对腰很好。','小张每个周末去游泳。',1,'Tiểu Trương tối thứ Tư hằng tuần đi bơi, anh nói bơi rất tốt cho lưng.\nCâu cho sẵn: Tiểu Trương cuối tuần nào cũng đi bơi.','Đoạn nghe nói “星期三晚上” (tối thứ Tư), không phải cuối tuần. Nên Sai.'),
tf('这个城市冬天虽然不太冷，但是空气很干，所以我总是觉得嗓子不舒服。','这个城市冬天特别冷。',1,'Mùa đông thành phố này tuy không quá lạnh nhưng không khí rất khô, nên tôi luôn thấy cổ họng khó chịu.\nCâu cho sẵn: Mùa đông thành phố này đặc biệt lạnh.','“不太冷” trái với “特别冷”. Cái khó chịu đến từ không khí khô. Nên Sai.'),
tf('会议原来定在下午三点，后来经理有事，改到了明天上午十点。','会议改到明天上午了。',0,'Cuộc họp ban đầu định 3 giờ chiều, sau đó giám đốc có việc nên dời sang 10 giờ sáng mai.\nCâu cho sẵn: Cuộc họp dời sang sáng mai.','“改到了明天上午十点” khớp với câu cho sẵn. Nên Đúng.'),
tf('我不喜欢吃甜的东西，可是每次看到蛋糕还是忍不住想尝一口。','他很喜欢吃甜的东西。',1,'Tôi không thích đồ ngọt, nhưng mỗi lần thấy bánh kem vẫn không nhịn được muốn nếm một miếng.\nCâu cho sẵn: Anh ấy rất thích đồ ngọt.','Câu đầu đã nói “不喜欢吃甜的”, việc muốn thử bánh chỉ là ngoại lệ. Nên Sai.'),
tf('爷爷说年轻时他走路上班，现在虽然退休了，每天还是走一万步。','爷爷现在每天还坚持走路。',0,'Ông nói hồi trẻ đi bộ đi làm, giờ tuy đã nghỉ hưu, mỗi ngày vẫn đi một vạn bước.\nCâu cho sẵn: Ông bây giờ mỗi ngày vẫn kiên trì đi bộ.','“每天还是走一万步” khớp với “每天还坚持走路”. Nên Đúng.')
]},
{t:'Phần 2',d:'Nghe một đoạn hội thoại ngắn (một lần), chọn đáp án đúng cho câu hỏi.',items:[
lm('女：你怎么又吃方便面？医生不是说你要少吃油炸和咸的东西吗？\n男：我知道，可是今天加班，没时间做饭。','男的为什么吃方便面？','没时间做饭',['觉得很好吃','不会做饭','家里没有米'],2,'Nữ: Sao cậu lại ăn mì gói? Bác sĩ chẳng phải bảo cậu ăn ít đồ chiên và đồ mặn sao?\nNam: Tớ biết, nhưng hôm nay tăng ca, không có thời gian nấu cơm.\nHỏi: Vì sao nam ăn mì gói?','Nam nói “没时间做饭” vì phải tăng ca. Việc ngon hay không, biết nấu hay không đều không được nhắc.'),
lm('男：听说你开始跑步了？一次能跑多远？\n女：刚开始，才三公里，不过我打算下个月跑到五公里。','女的下个月打算跑多远？','五公里',['三公里','八公里','十公里'],0,'Nam: Nghe nói cậu bắt đầu chạy bộ rồi? Mỗi lần chạy được bao xa?\nNữ: Mới bắt đầu, mới ba cây số, nhưng tháng sau tớ định chạy tới năm cây số.\nHỏi: Tháng sau nữ định chạy bao xa?','“下个月跑到五公里”. Ba cây số là hiện tại, các số còn lại không được nhắc.'),
lm('女：这件衬衫太小了，有大一点儿的吗？\n男：有，不过只剩蓝色的了，您要试试吗？','他们最可能在哪儿？','商店',['医院','学校','机场'],1,'Nữ: Chiếc sơ mi này nhỏ quá, có cỡ lớn hơn không?\nNam: Có, nhưng chỉ còn màu xanh, chị muốn thử không?\nHỏi: Họ có thể đang ở đâu?','Hỏi cỡ áo, còn màu nào, “试试” (thử) đều là hội thoại mua sắm trong cửa hàng.'),
lm('男：你脸色不太好，是不是感冒了？\n女：可能吧，昨天晚上窗户开了一夜，早上起来就头疼。','女的为什么不舒服？','晚上开着窗户睡觉',['吃坏了东西','整夜没睡觉','工作太累'],3,'Nam: Sắc mặt cậu không tốt, có phải cảm rồi không?\nNữ: Có thể, tối qua cửa sổ mở suốt đêm, sáng dậy đã đau đầu.\nHỏi: Vì sao nữ không khỏe?','Từ khóa “窗户开了一夜”, tức là ngủ mà để cửa sổ mở. Không nhắc ăn hỏng bụng hay làm việc mệt.'),
lm('女：电影七点开始，我们六点半在门口见，好吗？\n男：我下班可能晚一点儿，你先去买票吧。','男的让女的做什么？','先买票',['先吃饭','改时间','在家等他'],2,'Nữ: Phim bắt đầu 7 giờ, chúng ta 6 rưỡi gặp ở cửa nhé?\nNam: Tớ tan làm có thể muộn một chút, cậu đi mua vé trước đi.\nHỏi: Nam bảo nữ làm gì?','“你先去买票吧” là lời đề nghị rõ ràng. Không ai nói ăn cơm hay đổi giờ.'),
lm('男：我最近想减肥，可是一到晚上就想吃东西。\n女：你可以试试晚饭后刷牙，这样就不太想吃了。','女的给男的什么建议？','晚饭后刷牙',['不吃晚饭','早点儿睡觉','多喝咖啡'],0,'Nam: Dạo này tớ muốn giảm cân, nhưng cứ đến tối là thèm ăn.\nNữ: Cậu thử đánh răng sau bữa tối, như vậy sẽ không thèm ăn nữa.\nHỏi: Nữ khuyên nam điều gì?','“晚饭后刷牙” là lời khuyên trực tiếp. Không có chuyện bỏ bữa hay uống cà phê.'),
lm('女：师傅，去火车站大概要多长时间？\n男：现在是下班时间，路上堵车，至少四十分钟。','去火车站为什么要这么久？','堵车',['路很远','下雨了','车坏了'],3,'Nữ: Bác tài, đến ga tàu khoảng bao lâu?\nNam: Giờ đang là giờ tan tầm, trên đường kẹt xe, ít nhất bốn mươi phút.\nHỏi: Vì sao đến ga lại lâu như vậy?','Nam giải thích ngay “路上堵车”. Không nói đường xa, mưa hay hỏng xe.'),
lm('男：你每天坐在电脑前八个小时，眼睛不累吗？\n女：累啊，所以我每隔一小时就站起来看看远处。','女的怎么保护眼睛？','经常看远处',['戴眼镜','买眼药水','少用电脑'],1,'Nam: Cậu ngồi trước máy tính tám tiếng mỗi ngày, mắt không mỏi sao?\nNữ: Mỏi chứ, nên cứ mỗi tiếng tớ lại đứng lên nhìn ra xa.\nHỏi: Nữ bảo vệ mắt bằng cách nào?','“每隔一小时就站起来看看远处”. Các cách khác không được nhắc, và cô ấy vẫn dùng máy tính cả ngày.'),
lm('女：这个周末你有空吗？我想请你帮我搬家。\n男：真不巧，我周六要去外地参加朋友的婚礼，周日可以。','男的什么时候可以帮忙？','周日',['周五','周六','下个月'],0,'Nữ: Cuối tuần này cậu rảnh không? Tớ muốn nhờ cậu giúp chuyển nhà.\nNam: Thật không may, thứ Bảy tớ đi tỉnh khác dự đám cưới bạn, Chủ nhật thì được.\nHỏi: Khi nào nam có thể giúp?','Thứ Bảy nam bận đám cưới, câu sau nói “周日可以”. Thứ Sáu và tháng sau không được nhắc.'),
lm('男：医生说我血压有点儿高，不能再吃那么咸了。\n女：那以后我做饭少放点儿盐吧。','女的以后做饭会怎么样？','少放盐',['多放糖','不做饭','多放油'],2,'Nam: Bác sĩ nói huyết áp tôi hơi cao, không được ăn mặn như vậy nữa.\nNữ: Vậy sau này em nấu cơm sẽ bỏ ít muối đi.\nHỏi: Sau này nữ nấu ăn sẽ thế nào?','“少放点儿盐” là câu trả lời trực tiếp. Không có chuyện thêm đường, dầu hay ngừng nấu.'),
lm('男：小李，你的行李箱怎么这么重？\n女：我带了很多书，打算在旅行的路上看。','女的箱子里有什么？','书',['衣服','水果','电脑'],1,'Nam: Tiểu Lý, vali của cậu sao nặng thế?\nNữ: Tớ mang rất nhiều sách, định đọc trên đường đi du lịch.\nHỏi: Trong vali của nữ có gì?','“我带了很多书”. Quần áo, trái cây, máy tính không được nhắc.'),
lm('女：你每天睡几个小时？\n男：大概六个小时，我知道不够，可是白天事情太多，没办法。','男的觉得自己怎么样？','睡得不够',['睡得太多','睡得很香','不想睡觉'],3,'Nữ: Mỗi ngày cậu ngủ mấy tiếng?\nNam: Khoảng sáu tiếng, tớ biết là không đủ, nhưng ban ngày việc nhiều quá, đành chịu.\nHỏi: Nam thấy mình thế nào?','“我知道不够” nghĩa là tự thấy ngủ chưa đủ. Phương án khác ngược hoặc không được nhắc.')
]},
{t:'Phần 3',d:'Nghe hội thoại hoặc đoạn văn dài hơn (một lần), chọn đáp án đúng.',items:[
lm(TA,'男的现在爬楼怎么样？','爬五层也没问题',['爬两层就喘','不能爬楼','只能坐电梯'],1,TAv+'Hỏi: Hiện giờ nam leo cầu thang thế nào?','“现在爬五层也没问题”. “爬两层就喘” là tình trạng trước đây.'),
lm(TA,'他们明天在哪儿见面？','公园东门',['公园西门','老张家','学校门口'],0,TAv+'Hỏi: Ngày mai họ gặp nhau ở đâu?','Câu cuối: “公园东门见”. Các địa điểm khác không được nhắc.'),
lm(TA,'关于老张，可以知道什么？','刚开始只能坚持十分钟',['今年才开始打太极拳','不喜欢爬楼','每天打两个小时'],3,TAv+'Hỏi: Có thể biết điều gì về lão Trương?','Ông nói “刚开始我只能坚持十分钟”. Ông bắt đầu từ năm ngoái, mỗi lần khoảng 40 phút, nên các phương án kia sai.'),
lm(TB,'很多人为什么周末睡懒觉？','想补回少睡的觉',['周末没有工作','不喜欢早饭','晚上太吵'],2,TBv+'Hỏi: Vì sao nhiều người cuối tuần ngủ nướng?','Câu đầu: “可以补回平时少睡的觉”, tức là muốn ngủ bù. Các lý do khác không được nhắc.'),
lm(TB,'专家建议周末怎么做？','起床时间和平时差不多',['想睡多久睡多久','中午再起床','不要睡觉'],0,TBv+'Hỏi: Chuyên gia khuyên cuối tuần nên làm gì?','Câu cuối: giờ dậy chênh không quá một tiếng so với ngày thường, tức là gần như giờ thường ngày.'),
lm(TC,'这个手机是怎么来的？','妹妹送的',['自己买的','同事借的','朋友修好的'],3,TCv+'Hỏi: Chiếc điện thoại này từ đâu mà có?','Nữ nói “是我妹妹送的生日礼物”. Không phải mua, mượn hay sửa.'),
lm(TC,'男的教女的做什么？','发照片',['打电话','拍照片','下载游戏'],1,TCv+'Hỏi: Nam dạy nữ làm gì?','Nữ không biết “照片怎么发给别人”, nam hướng dẫn chọn ảnh rồi chọn tên bạn. Đó là gửi ảnh.'),
lm(TD,'这份工作最大的好处是什么？','能看到不同的风景',['工资很高','不用上班','常常在家'],2,TDv+'Hỏi: Lợi ích lớn nhất của công việc này là gì?','Đoạn nói “最大的好处是可以看到各种各样的风景”. Lương cao hay không phải đi làm không được nhắc.'),
lm(TD,'小林为什么带小药箱？','怕在外面生病',['他是医生','给朋友用','药店太远'],0,TDv+'Hỏi: Vì sao Tiểu Lâm mang hộp thuốc nhỏ?','Trước đó đoạn nói đôi khi anh bị ốm khi đi xa, nên mang thuốc cảm và băng cá nhân để phòng.'),
lm(TD,'关于小林，下面哪个正确？','经常住酒店',['不喜欢旅行','在医院工作','每天回家吃饭'],3,TDv+'Hỏi: Điều nào sau đây đúng về Tiểu Lâm?','Đoạn nói “经常住酒店”. Anh làm ở công ty du lịch, ít được ăn cơm nhà, nên các phương án khác sai.')
]}
];

var R=[
{t:'Phần 1',d:'Chọn từ thích hợp điền vào chỗ trống.',items:[
cz('医生建议他每天都要（　）运动，不能三天打鱼两天晒网。','坚持',['保护','打扰','拒绝'],0,'Bác sĩ khuyên anh mỗi ngày đều phải kiên trì vận động, không được lúc làm lúc nghỉ.','“坚持运动” là kết hợp quen thuộc, hợp với ý “không được ba ngày đánh cá hai ngày phơi lưới”. Các từ khác không hợp nghĩa.'),
cz('他的脾气很好，从来不跟别人（　）。','吵架',['打扫','打扮','打听'],1,'Tính anh ấy rất tốt, chưa bao giờ cãi nhau với người khác.','“跟别人吵架” là cách nói đúng. “打扫” (quét dọn), “打扮” (ăn diện), “打听” (hỏi thăm) không đi với “跟别人” theo nghĩa này.'),
cz('经常熬夜会（　）身体健康。','影响',['表示','打算','相信'],2,'Thường xuyên thức khuya sẽ ảnh hưởng đến sức khỏe.','“影响身体健康” là cụm cố định. Ba từ còn lại không hợp ngữ nghĩa với tân ngữ “身体健康”.'),
cz('我对海鲜（　），一吃就起红点儿。','过敏',['满意','感动','害羞'],3,'Tôi bị dị ứng hải sản, hễ ăn là nổi mẩn đỏ.','“对……过敏” (dị ứng với…) khớp với hậu quả “nổi mẩn đỏ”. Các từ còn lại không phải bệnh lý.'),
cz('这道菜看起来很辣，（　）吃起来并不辣。','其实',['因此','于是','否则'],1,'Món này nhìn có vẻ cay, nhưng thật ra ăn không cay.','“看起来……，其实……” diễn tả sự thật trái với vẻ ngoài. “因此/于是” chỉ kết quả, “否则” là “nếu không”, đều không hợp.'),
cz('他上课常常（　），老师批评了他好几次。','迟到',['出发','放弃','发生'],2,'Anh ấy lên lớp hay đi muộn, thầy giáo đã phê bình mấy lần.','Bị phê bình vì thói quen xấu thì hợp với “迟到” (đi muộn). Các từ khác không hợp ngữ cảnh.'),
cz('游泳是一项很好的运动，（　）适合老年人。','尤其',['仍然','一直','难道'],3,'Bơi lội là môn vận động rất tốt, nhất là phù hợp với người cao tuổi.','“尤其” nghĩa là “đặc biệt là”, nhấn mạnh một đối tượng nổi bật. “仍然”, “一直”, “难道” không tạo được nghĩa này.'),
cz('我的电脑突然（　）了，怎么也打不开。','坏',['掉','倒','换'],0,'Máy tính của tôi đột nhiên hỏng, mở thế nào cũng không lên.','“坏了” là hỏng, hợp với “打不开”. “掉”, “倒”, “换” không hợp nghĩa câu này.'),
cz('这个问题太难了，我（　）了半天也没想出来。','考虑',['同意','增加','解释'],0,'Vấn đề này khó quá, tôi suy nghĩ cả buổi cũng không nghĩ ra.','“考虑了半天也没想出来” hợp nghĩa. Ba từ còn lại không đi với “想出来”.'),
cz('虽然这家店不大，（　）东西很全。','但是',['因为','如果','所以'],2,'Tuy cửa hàng này không lớn nhưng đồ rất đầy đủ.','“虽然……但是……” là cặp từ nhượng bộ. “因为”, “如果”, “所以” không đi với “虽然”.')
]},
{t:'Phần 2',d:'Đọc các đoạn văn ngắn, chọn đáp án đúng. Mỗi đoạn có hai câu hỏi.',items:[
rd('很多人觉得只要吃得少就能减肥，其实不是这样。如果长期不吃早饭，中午就会饿得吃很多，反而容易变胖。营养专家说，减肥最重要的是吃得均衡，再加上适当的运动。','长期不吃早饭会怎么样？','容易变胖',['马上变瘦','更有精神','不想吃午饭'],1,'Nhiều người nghĩ chỉ cần ăn ít là giảm được cân, thật ra không phải vậy. Nếu lâu dài không ăn sáng, buổi trưa sẽ đói mà ăn rất nhiều, ngược lại dễ béo lên. Chuyên gia dinh dưỡng nói điều quan trọng nhất để giảm cân là ăn uống cân bằng, cộng thêm vận động vừa phải.\nHỏi: Lâu dài không ăn sáng sẽ thế nào?','Đoạn nói “反而容易变胖”. Các phương án còn lại trái với ý đoạn văn.'),
rd('很多人觉得只要吃得少就能减肥，其实不是这样。如果长期不吃早饭，中午就会饿得吃很多，反而容易变胖。营养专家说，减肥最重要的是吃得均衡，再加上适当的运动。','专家认为减肥最重要的是什么？','吃得均衡并适当运动',['完全不吃主食','每天跑步三小时','只吃水果'],0,'(Đoạn văn như trên)\nHỏi: Chuyên gia cho rằng điều quan trọng nhất để giảm cân là gì?','Câu cuối: “吃得均衡，再加上适当的运动”. Các cách cực đoan còn lại đều không được nhắc.'),
rd('我家楼下有一个小花园，以前很少有人去。去年，邻居们一起种了花，还放了几把椅子。现在每到傍晚，老人们都会坐在那儿聊天，孩子们也在旁边玩儿，花园成了大家最喜欢的地方。','这个小花园以前怎么样？','很少有人去',['非常热闹','正在修理','没有花'],3,'Dưới nhà tôi có một vườn hoa nhỏ, trước đây rất ít người đến. Năm ngoái, hàng xóm cùng trồng hoa, còn đặt mấy chiếc ghế. Giờ cứ đến chiều tối, các cụ ngồi đó trò chuyện, trẻ con chơi bên cạnh, vườn hoa thành nơi mọi người yêu thích nhất.\nHỏi: Vườn hoa nhỏ này trước đây thế nào?','Câu đầu: “以前很少有人去”. “非常热闹” là tình trạng hiện nay.'),
rd('我家楼下有一个小花园，以前很少有人去。去年，邻居们一起种了花，还放了几把椅子。现在每到傍晚，老人们都会坐在那儿聊天，孩子们也在旁边玩儿，花园成了大家最喜欢的地方。','现在傍晚花园里的情况是什么？','老人聊天，孩子玩儿',['只有孩子','没人去了','大家在种花'],2,'(Đoạn văn như trên)\nHỏi: Tình hình vườn hoa lúc chiều tối hiện nay thế nào?','Câu “老人们都会坐在那儿聊天，孩子们也在旁边玩儿” nói rõ cả hai. Việc trồng hoa đã xảy ra từ năm ngoái.'),
rd('办公室里的人常常一坐就是一整天，这对腰和脖子都不好。有一家公司想了个办法：每天下午三点，大家一起站起来做五分钟的小运动。开始有人觉得麻烦，一个月以后，大家都说工作起来更有精神了。','这家公司想了什么办法？','下午大家一起做小运动',['让大家早点儿下班','买新桌子','减少工作时间'],0,'Người làm văn phòng thường ngồi cả ngày, điều này không tốt cho lưng và cổ. Có công ty nghĩ ra cách: mỗi ngày 3 giờ chiều, mọi người cùng đứng lên làm vận động nhỏ năm phút. Lúc đầu có người thấy phiền, một tháng sau ai cũng nói làm việc có tinh thần hơn.\nHỏi: Công ty đã nghĩ ra cách gì?','Đoạn nêu rõ “每天下午三点，大家一起站起来做五分钟的小运动”. Các cách khác không được nhắc.'),
rd('办公室里的人常常一坐就是一整天，这对腰和脖子都不好。有一家公司想了个办法：每天下午三点，大家一起站起来做五分钟的小运动。开始有人觉得麻烦，一个月以后，大家都说工作起来更有精神了。','一个月以后，大家觉得怎么样？','工作更有精神',['更麻烦了','腰更疼了','时间不够用'],3,'(Đoạn văn như trên)\nHỏi: Một tháng sau mọi người thấy thế nào?','Câu cuối: “工作起来更有精神了”. “麻烦” chỉ là cảm giác lúc đầu.'),
rd('王明的手机昨天坏了，他到商店修理。店员说，修好至少要三天，而且要花两百多块钱。王明想了想，觉得不如买个新的，因为他的手机已经用了五年。','修好王明的手机至少要多长时间？','三天',['一天','五天','一个星期'],2,'Điện thoại của Vương Minh hôm qua bị hỏng, anh đến cửa hàng sửa. Nhân viên nói sửa xong ít nhất ba ngày, hơn nữa phải tốn hơn hai trăm tệ. Vương Minh nghĩ một lúc, thấy chi bằng mua cái mới, vì điện thoại anh đã dùng năm năm.\nHỏi: Sửa xong điện thoại của Vương Minh ít nhất mất bao lâu?','“至少要三天”. Năm là số năm đã dùng, không phải thời gian sửa.'),
rd('王明的手机昨天坏了，他到商店修理。店员说，修好至少要三天，而且要花两百多块钱。王明想了想，觉得不如买个新的，因为他的手机已经用了五年。','王明最后可能会怎么做？','买一部新手机',['继续等修好','送给别人','再去另一家店修'],1,'(Đoạn văn như trên)\nHỏi: Cuối cùng Vương Minh có thể sẽ làm gì?','“觉得不如买个新的” cho thấy anh nghiêng về việc mua máy mới, vì máy đã dùng năm năm và sửa vừa lâu vừa đắt.'),
rd('有人说喝牛奶对身体好，也有人说不一定适合每个人。其实有些人喝了牛奶会肚子疼，这是因为他们的身体不容易消化牛奶。如果你也这样，可以试试喝酸奶，或者吃别的含钙多的食物。','有些人喝牛奶为什么肚子疼？','身体不容易消化牛奶',['牛奶太凉','牛奶过期了','喝得太快'],0,'Có người nói uống sữa tốt cho cơ thể, cũng có người nói chưa chắc hợp với mọi người. Thật ra có người uống sữa sẽ đau bụng, vì cơ thể họ khó tiêu hóa sữa. Nếu bạn cũng vậy, có thể thử uống sữa chua, hoặc ăn thực phẩm khác giàu canxi.\nHỏi: Vì sao có người uống sữa lại đau bụng?','Đoạn giải thích “他们的身体不容易消化牛奶”. Các lý do khác không được nhắc.'),
rd('有人说喝牛奶对身体好，也有人说不一定适合每个人。其实有些人喝了牛奶会肚子疼，这是因为他们的身体不容易消化牛奶。如果你也这样，可以试试喝酸奶，或者吃别的含钙多的食物。','这些人可以怎么办？','试试喝酸奶',['多喝几杯牛奶','少吃盐','不吃任何东西'],2,'(Đoạn văn như trên)\nHỏi: Những người này có thể làm thế nào?','Câu cuối đề xuất “可以试试喝酸奶”, hoặc ăn thức ăn giàu canxi khác.'),
rd('我是去年秋天来到这座城市读书的。刚来的时候，我连地铁都不会坐，常常走错路。现在我不但熟悉了每一条路线，还能给新同学当向导。','刚来的时候，“我”怎么样？','常常走错路',['很熟悉地铁','不想读书','每天迟到'],1,'Tôi đến thành phố này học vào mùa thu năm ngoái. Lúc mới đến, đến tàu điện ngầm tôi cũng không biết đi, hay đi nhầm đường. Giờ tôi không chỉ quen từng tuyến mà còn làm hướng dẫn cho bạn học mới.\nHỏi: Lúc mới đến, “tôi” thế nào?','“连地铁都不会坐，常常走错路”. Quen đường là chuyện của hiện tại.'),
rd('我是去年秋天来到这座城市读书的。刚来的时候，我连地铁都不会坐，常常走错路。现在我不但熟悉了每一条路线，还能给新同学当向导。','现在“我”能做什么？','给新同学带路',['去别的城市','教别人开车','自己修地铁'],3,'(Đoạn văn như trên)\nHỏi: Bây giờ “tôi” có thể làm gì?','“还能给新同学当向导” nghĩa là có thể dẫn đường cho bạn học mới. Các phương án khác không có trong bài.')
]},
{t:'Phần 3',d:'Chọn câu thích hợp điền vào chỗ trống (　) trong đoạn văn.',items:[
fl('我最近开始学做饭。一开始总是把菜做得太咸，（　）。现在，朋友们都说我做的菜很好吃。','后来我慢慢掌握了放盐的方法',['所以我从来不进厨房','因为我已经是厨师了','我家根本没有厨房'],2,'Gần đây tôi bắt đầu học nấu ăn. Lúc đầu luôn nấu món quá mặn, (về sau tôi dần nắm được cách bỏ muối). Bây giờ bạn bè đều nói món tôi nấu rất ngon.','Chỗ trống nằm giữa “một lúc đầu quá mặn” và “bây giờ nấu ngon”, cần câu thể hiện quá trình tiến bộ. Các câu còn lại mâu thuẫn với việc đang học nấu.'),
fl('长时间看手机对眼睛不好。（　），每看一个小时就应该休息十分钟。','为了保护眼睛',['虽然手机很便宜','因为我没有手机','如果手机坏了'],0,'Nhìn điện thoại lâu không tốt cho mắt. (Để bảo vệ mắt), cứ xem một tiếng thì nên nghỉ mười phút.','Vế sau là cách làm cụ thể, nên vế trước cần nêu mục đích “为了保护眼睛”. Các phương án khác không hợp logic.'),
fl('下个月公司要搬到新的办公楼，（　）。所以大家这周要把自己的东西整理好。','搬家公司下周一就会来拿箱子',['新办公楼的环境很差','经理已经辞职了','大家都不想上班'],3,'Tháng sau công ty sẽ chuyển sang tòa nhà văn phòng mới, (công ty chuyển nhà thứ Hai tuần sau sẽ đến lấy thùng). Vì vậy tuần này mọi người phải sắp xếp đồ của mình xong.','“所以” cho thấy cần một lý do dẫn đến việc phải dọn đồ gấp, chỉ có việc công ty chuyển nhà sắp đến lấy thùng là hợp lý.'),
fl('游泳不但可以锻炼身体，（　）。夏天去游泳，既凉快又健康。','而且对减肥也有帮助',['所以我不喜欢游泳','但是游泳池很远','不过今天没下雨'],1,'Bơi lội không chỉ rèn luyện cơ thể, (mà còn giúp ích cho việc giảm cân). Mùa hè đi bơi vừa mát vừa tốt cho sức khỏe.','“不但……，而且……” là cặp tăng tiến, vế sau nêu thêm lợi ích. Các phương án khác không đi cùng “不但”.'),
fl('我弟弟特别爱玩游戏，（　）。妈妈为此很担心，规定他每天只能玩一个小时。','常常玩到半夜还不睡觉',['所以成绩一直第一','从来不碰电脑','只喜欢看书'],2,'Em trai tôi rất mê chơi game, (hay chơi đến nửa đêm vẫn không ngủ). Mẹ vì thế rất lo, quy định mỗi ngày chỉ được chơi một tiếng.','Mẹ lo và đặt quy định, nên chỗ trống phải nêu hành vi chơi quá đà. Các câu kia mâu thuẫn với “爱玩游戏”.'),
fl('去中国旅游的时候，如果想吃到最地道的菜，（　）。他们知道哪家店最好吃，价钱也不贵。','最好问问当地人',['就去机场的饭馆','不要问任何人','应该一直待在酒店'],0,'Khi đi du lịch Trung Quốc, nếu muốn ăn món chính gốc nhất, (tốt nhất nên hỏi người địa phương). Họ biết quán nào ngon nhất, giá cũng không đắt.','Câu sau dùng “他们” chỉ người địa phương, nên chỗ trống phải nhắc đến họ. Các câu còn lại không liên quan.'),
fl('睡觉以前喝一杯热牛奶，可以帮助睡眠。（　），因为咖啡里的东西会让人更兴奋。','但是睡觉前最好别喝咖啡',['所以多喝几杯咖啡','所以牛奶比水便宜','因此咖啡对睡觉有帮助'],3,'Trước khi ngủ uống một cốc sữa nóng có thể giúp ngủ ngon. (Nhưng trước khi ngủ tốt nhất đừng uống cà phê), vì chất trong cà phê sẽ khiến người ta hưng phấn hơn.','Vế sau giải thích bằng “因为” rằng cà phê gây hưng phấn, nên chỗ trống phải là lời khuyên đừng uống cà phê.'),
fl('他一直想当一名歌手，（　）。虽然工作很累，晚上他还是坚持去学唱歌。','可是为了生活，白天他只能在公司上班',['所以他决定放弃唱歌','因为他不喜欢音乐','但是他没有时间吃饭'],1,'Anh luôn muốn làm ca sĩ, (nhưng vì cuộc sống, ban ngày anh chỉ có thể đi làm ở công ty). Tuy công việc rất mệt, buổi tối anh vẫn kiên trì đi học hát.','Câu sau “虽然工作很累” nói về công việc, nên chỗ trống phải nhắc anh đi làm ban ngày. Các câu khác mâu thuẫn với việc vẫn kiên trì học hát.'),
fl('参加比赛不一定要拿第一，（　）。只要你努力了，就已经很棒了。','重要的是自己有没有努力',['第一名一定最好','比赛都没有意义','结果最重要'],2,'Tham gia thi đấu không nhất thiết phải giành hạng nhất, (quan trọng là bản thân có cố gắng hay không). Chỉ cần bạn đã nỗ lực thì đã rất tuyệt rồi.','Câu sau “只要你努力了” hô ứng với ý “có cố gắng hay không”. Các phương án khác ngược với ý “không nhất thiết hạng nhất”.'),
fl('这件衣服的颜色我很喜欢，（　）。我想再看看别的款式，比较一下。','可是价格比我想的高一些',['所以我马上就买了','因为它是黑色的','而且我从来不买衣服'],0,'Tôi rất thích màu của chiếc áo này, (nhưng giá cao hơn tôi nghĩ một chút). Tôi muốn xem thêm các kiểu khác để so sánh.','Câu sau cho thấy người nói chưa quyết mua, nên cần một điểm chưa vừa ý như giá. “所以我马上就买了” mâu thuẫn.')
]}
];
var W=[
{t:'Phần 1',d:'Dùng từ cho sẵn để viết một câu hoàn chỉnh. Sau khi nộp bài, so với câu mẫu và tự chấm.',items:[
wr('Từ cho sẵn：担心','妈妈担心我一个人在国外生活不习惯。','Mẹ lo tôi sống một mình ở nước ngoài sẽ không quen.','“担心” nghĩa là lo lắng, thường theo sau là một mệnh đề: 担心 + sự việc. Câu đạt yêu cầu khi nêu rõ người lo và điều lo.'),
wr('Từ cho sẵn：差点儿','我今天早上差点儿迟到。','Sáng nay tôi suýt nữa thì đến muộn.','“差点儿” diễn tả sự việc xấu suýt xảy ra nhưng không xảy ra, như “差点儿迟到” (suýt muộn nhưng đã kịp).'),
wr('Từ cho sẵn：为了','为了身体健康，他每天早上都去跑步。','Vì sức khỏe, mỗi sáng anh ấy đều đi chạy bộ.','“为了” + mục đích, đứng đầu câu, sau đó là hành động đạt mục đích đó. Chú ý mục đích và hành động phải liên quan.'),
wr('Từ cho sẵn：一边……一边……','他一边吃早饭，一边看新闻。','Anh ấy vừa ăn sáng vừa xem tin tức.','“一边……一边……” diễn tả hai hành động diễn ra đồng thời, chủ ngữ giống nhau. Mỗi vế cần có động từ.'),
wr('Từ cho sẵn：经验','他有很多教孩子的经验。','Anh ấy có nhiều kinh nghiệm dạy trẻ.','“经验” là danh từ (kinh nghiệm), thường dùng “有经验 / 很多经验 / 缺少经验”. Câu cần dùng nó như danh từ.')
]},
{t:'Phần 2',d:'Viết một đoạn văn ngắn, tối thiểu 80 chữ Hán. Sau khi nộp bài, so với bài mẫu và tự chấm.',items:[
{t:'write',long:1,min:80,q:'Dùng các từ 习惯、锻炼、饮食、因为 viết một đoạn văn khoảng 80 chữ về thói quen sống lành mạnh của bạn (gợi ý: 早睡早起、运动、吃饭).',model:'我有几个保持健康的好习惯。首先，我每天晚上十一点以前睡觉，早上六点半起床，所以白天很有精神。其次，我每个星期去游泳三次，因为游泳可以锻炼全身。在饮食方面，我尽量多吃蔬菜和水果，少吃油炸的东西，也很少喝饮料。刚开始的时候，这些习惯并不容易坚持，但是现在我已经习惯了。我觉得身体好才能把工作和学习做好。',vi:'Tôi có vài thói quen tốt để giữ gìn sức khỏe. Trước hết, mỗi tối tôi ngủ trước 11 giờ, sáng 6 rưỡi dậy, nên ban ngày rất tỉnh táo. Tiếp theo, mỗi tuần tôi đi bơi ba lần vì bơi rèn luyện toàn thân. Về ăn uống, tôi cố ăn nhiều rau củ và hoa quả, ít đồ chiên rán, cũng ít uống nước ngọt. Lúc đầu những thói quen này không dễ duy trì, nhưng giờ tôi đã quen. Tôi thấy có sức khỏe tốt mới làm tốt công việc và học tập.',why:'Bài viết nên chia ý rõ (首先、其次、在饮食方面), dùng đủ bốn từ cho sẵn và đạt trên 80 chữ. Có thể thêm “刚开始……现在……” để so sánh trước và sau.'}
]}
];
var S=[
{t:'Phần 1',d:'Nghe câu rồi nhắc lại. Hãy đọc chính xác và rõ ràng.',items:[
sp('repeat','我每天晚上十一点以前睡觉。','Nghe và nhắc lại.','我每天晚上十一点以前睡觉。',[],'Mỗi tối tôi ngủ trước 11 giờ.','Đọc rõ “十一点” và “以前”, chú ý số đếm. Giữ tốc độ đều.'),
sp('repeat','多吃蔬菜和水果对身体很有好处。','Nghe và nhắc lại.','多吃蔬菜和水果对身体很有好处。',[],'Ăn nhiều rau và hoa quả rất có lợi cho cơ thể.','Ngắt nhẹ sau “水果”, đọc rõ “对身体” và “好处”.'),
sp('repeat','医生让我最近少吃油腻的东西。','Nghe và nhắc lại.','医生让我最近少吃油腻的东西。',[],'Bác sĩ bảo dạo này tôi ăn ít đồ dầu mỡ.','Câu có “让”, đọc liền “让我最近”, và đọc đúng chữ “腻”.'),
sp('repeat','这个周末公司要组织大家去爬山。','Nghe và nhắc lại.','这个周末公司要组织大家去爬山。',[],'Cuối tuần này công ty sẽ tổ chức cho mọi người đi leo núi.','Chú ý “组织” đọc đủ hai âm, ngắt nhẹ sau “公司”.'),
sp('repeat','你知道最近的药店在哪儿吗？','Nghe và nhắc lại.','你知道最近的药店在哪儿吗？',[],'Bạn có biết hiệu thuốc gần nhất ở đâu không?','Đây là câu hỏi, lên giọng ở cuối. Đọc rõ “药店” và “最近”.')
]},
{t:'Phần 2',d:'Nghe câu hỏi và trả lời ngắn gọn bằng một đến hai câu.',items:[
sp('answer','你平时怎么锻炼身体？','Nghe câu hỏi và trả lời.','我平时喜欢跑步，每个星期跑三次，每次跑半个小时。',['跑步','星期'],'Bình thường bạn rèn luyện thân thể thế nào?','Nêu một hoạt động cụ thể và tần suất, ví dụ “每个星期……次”.'),
sp('answer','你每天几点起床？','Nghe câu hỏi và trả lời.','我每天早上六点半起床，起床以后先喝一杯水，然后去吃早饭。',['起床','早上'],'Mỗi ngày bạn dậy lúc mấy giờ?','Trả lời giờ giấc trước, rồi thêm một hoạt động sau đó bằng “先……然后……”.'),
sp('answer','你觉得自己睡得够吗？','Nghe câu hỏi và trả lời.','我觉得不太够，因为晚上常常看手机，睡得比较晚。',['睡','觉得'],'Bạn thấy mình ngủ có đủ không?','Dùng “我觉得……” và nêu lý do bằng “因为……”.'),
sp('answer','生病的时候你一般怎么办？','Nghe câu hỏi và trả lời.','生病的时候我一般先在家休息，如果还不好就去医院看医生。',['生病','医院'],'Khi bị bệnh bạn thường làm gì?','Dùng “先……，如果……就……” để trình bày từng bước tự nhiên.'),
sp('answer','你最喜欢的一种水果是什么？','Nghe câu hỏi và trả lời.','我最喜欢芒果，因为它又甜又香，而且很有营养。',['喜欢','因为'],'Loại trái cây bạn thích nhất là gì?','Nêu tên trái cây và lý do. Có thể dùng “又……又……” để miêu tả.')
]},
{t:'Phần 3',d:'Đọc câu hỏi trên màn hình và nghe, sau đó trả lời tự do trong khoảng 30 giây.',items:[
sp('open','请谈谈你认为什么是健康的生活方式。','Trả lời tự do (khoảng 30 giây).','我认为健康的生活方式有三个方面。第一，要早睡早起，每天睡够七个小时。第二，要吃得均衡，少吃油炸的东西。第三，要经常运动，比如走路或者游泳。如果每天都这样做，身体一定会越来越好。',['健康','运动'],'Hãy nói bạn nghĩ lối sống lành mạnh là gì.','Chia theo “第一、第二、第三”: ngủ, ăn, vận động. Kết thúc bằng một câu tổng kết.','请谈谈你认为什么是健康的生活方式。'),
sp('open','你的城市里，人们平时怎么上班？请介绍一下。','Trả lời tự do (khoảng 30 giây).','在我的城市，大多数人骑摩托车上班，因为这样比较方便，也不太贵。有的人坐公共汽车，不过上下班的时候人很多。最近新开了地铁，所以越来越多的人选择坐地铁。我自己一般骑自行车，既环保又能锻炼身体。',['上班','因为'],'Ở thành phố của bạn, mọi người thường đi làm bằng gì? Hãy giới thiệu.','Nêu phương tiện phổ biến nhất, lý do, rồi nói về cách bạn đi. Dùng “有的……有的……” hoặc “越来越多”.','你的城市里，人们平时怎么上班？请介绍一下。'),
sp('open','请介绍一个你最好的朋友。','Trả lời tự do (khoảng 30 giây).','我最好的朋友叫小英，我们是大学同学。她性格很开朗，也很爱帮助别人。我们都喜欢看电影，周末常常一起去电影院。有一次我生病了，她还特意来我家照顾我，我非常感动。',['朋友','喜欢'],'Hãy giới thiệu người bạn thân nhất của bạn.','Gợi ý: tên, quen thế nào, tính cách, sở thích chung, một kỷ niệm. Mỗi ý một câu đơn giản.','请介绍一个你最好的朋友。'),
sp('open','你想不想换一份工作？为什么？','Trả lời tự do (khoảng 30 giây).','我暂时不想换工作。虽然现在的工作有点儿累，但是同事们都很友好，经理也很照顾我。而且我还在学习很多新东西。如果以后有更好的机会，我可能会考虑。',['工作','虽然'],'Bạn có muốn đổi việc không? Vì sao?','Nêu quan điểm rõ ràng (想 hoặc 不想) rồi giải thích bằng “虽然……但是……” hoặc “因为”.','你想不想换一份工作？为什么？'),
sp('open','压力大的时候，你怎么放松自己？','Trả lời tự do (khoảng 30 giây).','压力大的时候，我一般会先听听音乐，让自己安静下来。有时候我会去公园散步，或者给好朋友打电话聊聊天。我觉得说出来以后，心情会好很多。另外，我还会早点儿睡觉，因为睡好了才有力气面对问题。',['压力','放松'],'Khi áp lực lớn bạn thư giãn bằng cách nào?','Nêu 2-3 cách (nghe nhạc, đi dạo, nói chuyện) và thêm cảm nhận. Dùng “有时候”, “另外” để nối ý.','压力大的时候，你怎么放松自己？')
]}
];
EXS[4].push({L:L,R:R,W:W,S:S});
})();
