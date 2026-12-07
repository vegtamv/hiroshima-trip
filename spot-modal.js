// Shared Photo & Detail Modal for Hiroshima, Sapporo, and Fukuoka Planners
// Fetches real landmark photos via Wikimedia/Wikipedia REST API (CORS-enabled, no API key required)

(function () {
  const SPOT_DETAILS = {
    // ================= HIROSHIMA =================
    'd1-1': {
      wiki: [['en', 'Hiroshima_Airport']],
      highlights: ['청주공항에서 직항 1시간 20분 거리', '시내까지 리무진버스 50분 직행', '공항 내 오코노미야키·모미지만주 상점 완비'],
      stay: '수속·이동 약 50분',
      tip: '입국심사 후 리무진버스 줄이 빠르게 길어지므로 수하물을 찾자마자 1층 밖 승강장으로 이동하세요.'
    },
    'd1-2': {
      wiki: [['en', 'Hondōri'], ['en', 'Hiroshima']],
      highlights: ['지붕 있는 대형 아케이드 쇼핑 거리', '평화기념공원·오코노미무라 모두 도보권', '공항 버스센터 하차 시 도보 5분'],
      stay: '체크인·휴식 30분',
      tip: '가미야초·혼도리 일대에 숙소를 잡으면 시내 일정을 대부분 걸어서 소화할 수 있습니다.'
    },
    'd1-3': {
      wiki: [['en', 'Hiroshima_Peace_Memorial'], ['en', 'Hiroshima_Peace_Memorial_Museum']],
      highlights: ['유네스코 세계문화유산 원폭 돔', '강변 산책로와 평화의 종·기념자료관', '12/30·31 휴관이므로 12/29 도착일 방문 필수'],
      stay: '약 1시간 15분',
      tip: '자료관 관람 후 해 질 녘 원폭 돔 조명이 켜질 때 강 건너편에서 사진을 찍으면 가장 인상적입니다.'
    },
    'd1-4': {
      wiki: [['en', 'Okonomiyaki'], ['ja', 'お好み村']],
      highlights: ['양배추·숙주·면을 겹겹이 굽는 히로시마풍 오코노미야키', '20여 개 철판구이 집이 모인 오코노미무라', '시원한 나마비루(생맥주)와 환상 조합'],
      stay: '약 1시간 30분',
      tip: '철판 앞 카운터석에 앉아 요리사가 굽는 과정을 보며 바로 헤라(주걱)로 떠먹는 게 현지 방식입니다.'
    },
    'd2-1': {
      wiki: [['en', 'JR_West_Miyajima_Ferry'], ['en', 'Itsukushima']],
      highlights: ['편도 10분이면 도착하는 바다 위 신사의 섬', 'JR 서일본 페리는 대형 도리이 가까이 지나가는 항로', '교통카드(ICOCA·스이카) 태그로 바로 승선'],
      stay: '이동·승선 50분',
      tip: '오전 9시 전후에 출발하면 매표소와 페리 대기 줄을 크게 줄일 수 있습니다.'
    },
    'd2-2': {
      wiki: [['en', 'Itsukushima_Shrine'], ['en', 'Itsukushima']],
      highlights: ['일본 3경 중 하나 · 유네스코 세계유산', '바다 위에 떠 있는 주홍빛 오토리이(대형 도리이)', '오모테산도 구운 굴·붕장어 덮밥(아나고메시)·모미지만주'],
      stay: '약 2시간 50분',
      tip: '미야지마 사슴은 종이나 음식 봉투를 잘 뺏어 먹으니 주의하세요! 간조 때는 도리이 아래까지 걸어갈 수 있습니다.'
    },
    'd2-3': {
      wiki: [['en', 'Kintai_Bridge'], ['en', 'Iwakuni_Castle']],
      highlights: ['못을 하나도 쓰지 않고 지은 5연 아치 목조다리(일본 3대 명교)', '연중무휴 개방 · 다리 건너 이와쿠니성 로프웨이 전망', '다리 앞 명물 100가지 맛 소프트아이스크림'],
      stay: '약 2시간',
      tip: '다리+로프웨이+이와쿠니성 통합 세트권(970엔)을 사면 개별 구매보다 저렴합니다.'
    },
    'd2-4': {
      wiki: [['ja', '宮浜温泉'], ['en', 'Onsen']],
      highlights: ['미야지마 섬이 정면으로 보이는 오션뷰 노천탕', '연말연시 무휴 영업 (10:00~22:00)', '천연 라돈 온천수 + 병설 식당 산해 정식'],
      stay: '약 2시간 (또는 료칸 1박)',
      tip: '수건은 대여·구매 가능하지만 호텔 수건을 챙겨가면 입욕료(약 850~950엔)만으로 가성비 있게 즐길 수 있습니다.'
    },
    'd3-1': {
      wiki: [['en', 'Onomichi'], ['en', 'Senkō-ji_(Onomichi)']],
      highlights: ['세토내해 다도해가 한눈에 펼쳐지는 전망대 PEAK', '아기자기한 언덕 골목 ‘고양이의 좁은 길(네코노호소미치)’', '로프웨이로 올라가고 걸어 내려오는 코스 추천'],
      stay: '약 2시간 30분',
      tip: '올라갈 땐 로프웨이(편도 500엔)를 타고, 내려올 때 고양이 길과 감성 카페를 구경하면 체력 소모가 적습니다.'
    },
    'd3-2': {
      wiki: [['en', 'Onomichi_ramen'], ['ja', 'ONOMICHI_U2']],
      highlights: ['멸치·간장 육수에 고소한 돼지 등지방을 띄운 오노미치 라멘', '바다 앞 옛 창고를 개조한 감성 복합공간 ONOMICHI U2', '베이커리·커피·자전거 숍이 어우러진 항구 산책로'],
      stay: '약 1시간 10분',
      tip: '12/31은 개인 라멘집 중 휴무가 있을 수 있으니 구글 지도에서 영업 여부를 미리 2~3곳 체크해 두세요.'
    },
    'd3-3': {
      wiki: [['en', 'Shimanami_Kaidō'], ['en', 'Ikuchijima']],
      highlights: ['세토내해 섬들을 웅장한 대교로 잇는 절경 루트', '일본 최대 레몬 산지 이쿠치지마(레몬섬)', '세토다 선셋비치 겨울 바다 노을 & 레몬 케이크'],
      stay: '약 2시간 15분',
      tip: '대중교통 이용 시 오노미치항에서 100엔 도선(5분)으로 건너편 무카이시마만 다녀와도 충분히 감성적입니다.'
    },
    'd3-4': {
      wiki: [['en', 'Toshikoshi_soba'], ['en', 'Hiroshima_Station']],
      highlights: ['12월 31일 밤 한 해의 액운을 끊고 장수를 비는 토시코시 소바', '미야지마 진카사이(불 축제) 또는 시내 신사 제야의 종', '연말 밤 JR·미야지마 페리 종야 운행'],
      stay: '약 2시간',
      tip: '12/31 저녁은 식당이 일찍 닫는 편이므로 19시 이전에 식사를 시작하는 것이 안전합니다.'
    },
    'd4-1': {
      wiki: [['en', 'Shukkei-en']],
      highlights: ['12/29~31 휴원 후 1월 1일 오전 9시 신정 정상 개장!', '400년 역사의 회유식 일본 정원과 아치형 돌다리', '겨울 아침 고요한 연못과 잉어 산책'],
      stay: '약 1시간',
      tip: '신정 아침 9시에 입장하면 사람도 적고 차분하게 새해 첫 산책을 즐길 수 있습니다.'
    },
    'd4-2': {
      wiki: [['en', 'Hiroshima_Castle']],
      highlights: ['1월 1일 신정 정상 개관하는 히로시마성 해자·천수각', '성내 히로시마 고코쿠 신사의 활기찬 새해 첫 참배(하츠모데)', '신년 부적(오마모리)과 운세 뽑기(오미쿠지) 체험'],
      stay: '약 1시간',
      tip: '1월 1일 고코쿠 신사 앞에는 현지인 참배객과 포장마차가 늘어서 일본 정월 분위기를 제대로 느낄 수 있습니다.'
    },
    'd4-3': {
      wiki: [['en', 'Momiji_manjū'], ['en', 'Hiroshima_Station']],
      highlights: ['히로시마역 2층 ekie에서 기념품 원스톱 쇼핑', '단풍잎 모양 모미지만주 · 세토우치 레몬 과자 · 굴 간장', '매콤한 히로시마 츠케멘 또는 아나고메시 도시락'],
      stay: '약 1시간',
      tip: '공항 리무진버스(5번 승강장)는 출발 직전 만차가 될 수 있으니 15분 전에는 줄을 서세요.'
    },
    'd4-4': {
      wiki: [['en', 'Hiroshima_Airport']],
      highlights: ['히로시마 15:30 출발 → 청주 16:55 도착 (RF385)', '공항 3층 식당가 및 2층 면세점 마지막 쇼핑', '시차 없이 1시간 25분 만에 청주 복귀'],
      stay: '수속·탑승 1시간 50분',
      tip: '액체류(굴 간장·사케·레몬청 등)는 반드시 위탁 수하물로 부치세요!'
    },

    // ================= SAPPORO / HOKKAIDO =================
    's-d1-1': {
      wiki: [['en', 'New_Chitose_Airport']],
      highlights: ['청주에서 직항 2시간 40분 만에 도착하는 설국 관문', '지하 1층 JR 쾌속 에어포트로 삿포로역까지 37분', '국내선 터미널에 로이스 월드·라멘 도장·온천 완비'],
      stay: '수속·이동 1시간 20분',
      tip: '공항에서 나오자마자 기온이 영하일 수 있으니 장갑·모자·목도리를 기내 가방에 미리 꺼내두세요.'
    },
    's-d1-2': {
      wiki: [['en', 'Odori_Park'], ['en', 'Soup_curry']],
      highlights: ['삿포로 중심을 가로지르는 눈 덮인 오도리 공원', '구운 채소와 닭다리가 통째로 들어간 홋카이도 스프카레', '지하 보행 통로(치카호)로 눈·추위 피해 쾌적 이동'],
      stay: '약 1시간 30분',
      tip: '인기 스프카레 집(가라쿠·스아게)은 대기 줄이 길어 11:30 오픈런이나 14시 이후 방문이 좋습니다.'
    },
    's-d1-3': {
      wiki: [['en', 'Sapporo_Beer_Museum']],
      highlights: ['12/31~1/3 휴관이므로 12/29~30 방문 필수!', '메이지 시대 붉은 벽돌 건축물과 맥주 역사 전시', '박물관 한정 3종 맥주 시음 세트(약 1,000엔)'],
      stay: '약 2시간',
      tip: '무료 자유관람 후 1층 스타홀에서 삿포로 클래식·개척사 맥주 시음 세트를 꼭 맛보세요.'
    },
    's-d1-4': {
      wiki: [['en', 'Susukino'], ['en', 'Jingisukan']],
      highlights: ['삿포로 대표 번화가 스스키노 & 닛카 아저씨 네온사인', '화로에 구워 먹는 부드러운 양고기 징기스칸', '오도리 공원 겨울 화이트 일루미네이션 야경'],
      stay: '약 2시간',
      tip: '징기스칸은 옷에 냄새가 잘 배니 가게에서 제공하는 비닐봉지나 락커에 외투를 꼭 보관하세요.'
    },
    's-d2-1': {
      wiki: [['en', 'Otaru_Canal'], ['en', 'Otaru']],
      highlights: ['눈 쌓인 석조 창고와 가스등이 빛나는 오타루 운하', 'JR 쾌속 열차 오른쪽 창가로 펼쳐지는 겨울 바다 절경', '12/30은 상점가 대부분이 정상 영업하는 최적의 날'],
      stay: '약 1시간 30분',
      tip: '오타루역에서 운하까지 내려가는 길에 눈길이 미끄러우니 천천히 보폭을 좁혀 걸으세요.'
    },
    's-d2-2': {
      wiki: [['en', 'Otaru_Music_Box_Museum'], ['en', 'LeTAO']],
      highlights: ['수만 개의 오르골이 반짝이는 오타루 오르골당 본관', '르타오(LeTAO) 본점 갓 나온 더블 프로마쥬 치즈케이크', '성게알·연어알·단새우 가득한 카이센동 & 오타루 스시'],
      stay: '약 3시간',
      tip: '오르골당 구경 후에는 오타루역으로 되돌아가지 말고 바로 옆 ‘미나미오타루역’에서 삿포로행 열차를 타세요!'
    },
    's-d2-3': {
      wiki: [['en', 'Jōzankei_Onsen'], ['ja', '豊平峡温泉']],
      highlights: ['눈 내리는 설산 계곡을 바라보는 100% 원천 대형 노천탕', '연중무휴 영업 (10:00~22:30)', '온천 후 화덕에서 구운 명물 인도 커리 & 난'],
      stay: '약 2시간 30분',
      tip: '삿포로역 출발 갓파라이너 직행버스는 연말 성수기라 출발 전 온라인 사전 예약을 강력 추천합니다.'
    },
    's-d3-1': {
      wiki: [['en', 'Noboribetsu']],
      highlights: ['일본 3대 온천지 중 하나인 노보리베츠 온천마을', '삿포로역에서 고속버스 1시간 40분 직행', '12/31 시내 휴무가 많은 날 료칸 1박으로 완벽 해결'],
      stay: '이동 1시간 40분',
      tip: '예약한 료칸에서 삿포로역 출발 전용 송영버스를 운영하는지 꼭 확인해 보세요(교통비 대폭 절약!).'
    },
    's-d3-2': {
      wiki: [['en', 'Noboribetsu'], ['ja', '登別地獄谷']],
      highlights: ['눈 덮인 화산 분화구에서 하얀 유황 연기가 솟아오르는 지옥계곡', '산책로 끝 숲속 천연 온천 족욕탕(오유누마가와)', '연중무휴 무료 관람'],
      stay: '약 2시간 30분',
      tip: '족욕탕에서 발을 닦을 작은 수건(손수건)을 하나 챙겨가면 아주 유용합니다.'
    },
    's-d3-3': {
      wiki: [['ja', '第一滝本館'], ['en', 'Ryokan']],
      highlights: ['5가지 온천수를 한 번에 즐기는 대형 유황 노천탕', '12/31 밤 대게 뷔페 또는 정통 가이세키 석식', '눈 맞으며 즐기는 새벽 노천탕 힐링'],
      stay: '1박 2식',
      tip: '유황 온천은 은(실버) 액세서리가 검게 변색되니 입욕 전 반지·목걸이는 꼭 빼두세요!'
    },
    's-d4-1': {
      wiki: [['en', 'Hokkaido_Shrine']],
      highlights: ['눈 쌓인 울창한 숲속에 자리한 홋카이도 대표 신사', '1월 1일 활기찬 일본 새해 첫 참배(하츠모데) 체험', '경내 롯카테이 찻집의 따뜻한 구운 떡 ‘한간사마’'],
      stay: '약 1시간 30분',
      tip: '1월 1일 오전은 참배 인파가 매우 많으므로 일정이 촉박하다면 노보리베츠에서 공항으로 바로 직행해도 좋습니다.'
    },
    's-d4-2': {
      wiki: [['en', 'New_Chitose_Airport']],
      highlights: ['1월 1일에도 연중무휴 정상 영업하는 초대형 공항 쇼핑몰', '3층 ‘홋카이도 라멘 도장’ & 로이스 초콜릿 월드', '시로이코이비토·르타오·롯카테이 기념품 총집합'],
      stay: '약 3시간',
      tip: '국내선 쇼핑몰에서 국제선 출국장까지는 걸어서 8~10분 걸리므로 수속 마감 1시간 전엔 이동하세요.'
    },
    's-d4-3': {
      wiki: [['en', 'New_Chitose_Airport']],
      highlights: ['신치토세 16:55 출발 → 청주 20:05 도착 (RF355)', '면세점 마지막 쇼핑 및 출국 수속'],
      stay: '수속·탑승 2시간',
      tip: '겨울철 항공기 제빙(디아이싱) 작업으로 20~30분 지연 출발하는 경우가 흔하니 여유 있게 대기하세요.'
    },

    // ================= FUKUOKA / YUFUIN =================
    'f-d1-1': {
      wiki: [['en', 'Fukuoka_Airport']],
      highlights: ['일본에서 시내와 가장 가까운 국제공항 (하카타역 15분!)', '국제선 1층 2번 승강장 하카타 직행버스 310엔', '청주에서 1시간 20~40분 초단거리 직항'],
      stay: '수속·이동 40분',
      tip: '오전 8시 도착이라 호텔 체크인 전 프런트에 캐리어만 맡기고 바로 다자이후로 출발하면 하루를 2배로 씁니다!'
    },
    'f-d1-2': {
      wiki: [['en', 'Dazaifu_Tenmangū']],
      highlights: ['학문의 신을 모시는 천년 신사 & 웅장한 녹나무 숲', '건축가 쿠마 켄고의 목조 스타벅스 컨셉스토어', '12/31~1/3 대규모 차량 통제 전에 방문하는 최적 타이밍'],
      stay: '약 2시간 30분',
      tip: '참배길에서 갓 구워주는 바삭한 팥떡 ‘우메가에모치(매화떡)’는 꼭 따뜻할 때 드세요!'
    },
    'f-d1-3': {
      wiki: [['en', 'Canal_City_Hakata'], ['en', 'Tenjin,_Fukuoka']],
      highlights: ['유럽풍 천장의 텐진 지하상가 & 트렌디 편집숍', '매 정시·30분마다 펼쳐지는 캐널시티 하카타 분수쇼', '돈키호테·드럭스토어·무인양품 원스톱 쇼핑'],
      stay: '약 3시간',
      tip: '면세 쇼핑 시 여권 원본이 필수이니 외출할 때 항상 여권을 지참하세요.'
    },
    'f-d1-4': {
      wiki: [['en', 'Nakasu'], ['en', 'Motsunabe']],
      highlights: ['나카가와 강변을 따라 늘어선 후쿠오카 명물 야타이(포장마차)', '고소한 소곱창과 부추·양배추가 어우러진 하카타 모츠나베', '후쿠오카 밤의 낭만을 느끼는 강변 산책'],
      stay: '약 2시간',
      tip: '야타이는 현금만 받는 곳이 많으므로 소액 엔화 현금(1,000엔권)을 미리 준비해 두세요.'
    },
    'f-d2-1': {
      wiki: [['en', 'Yufuin_no_Mori'], ['en', 'Yufuin_Station']],
      highlights: ['초록빛 클래식 열차 ‘유후인노모리’ 또는 하카타 직행 고속버스', '창밖으로 펼쳐지는 규슈 산악 마을 풍경', '12/30은 유후인 상점가가 정상 영업하는 베스트 타이밍'],
      stay: '이동 2시간 15분',
      tip: '유후인역 앞 ‘유후인 치키’에 캐리어를 맡기면 료칸으로 배송해 주어(유료) 두 손 가볍게 구경할 수 있습니다.'
    },
    'f-d2-2': {
      wiki: [['en', 'Yufuin,_Ōita'], ['en', 'Lake_Kinrin']],
      highlights: ['동화 속 마을 같은 유노츠보 거리 & 플로랄 빌리지', '금상 고로케 · 미르히 치즈케이크 · 분고규 덮밥(유후마부시)', '겨울 아침 물안개가 신비롭게 피어오르는 긴린코 호수'],
      stay: '약 3시간 15분',
      tip: '유후마부시(신)와 B-speak 롤케이크는 오전에 품절·대기가 빠르므로 도착하자마자 먼저 들르세요!'
    },
    'f-d2-3': {
      wiki: [['en', 'Yufuin_Onsen'], ['en', 'Ryokan']],
      highlights: ['유후다케 산을 바라보는 프라이빗 노천탕 & 가족탕', '지역 제철 식재료로 차려낸 정통 가이세키 석식', '조용한 산골 온천마을의 겨울 밤 힐링'],
      stay: '1박 2식',
      tip: '유후인 료칸은 보통 저녁 18:00~19:00에 석식을 제공하므로 16시 전후에 체크인해 온천을 먼저 즐기세요.'
    },
    'f-d3-1': {
      wiki: [['en', 'Hells_of_Beppu']],
      highlights: ['연중무휴! 12/31에도 활기차게 관람하는 벳푸 지옥온천', '신비로운 코발트빛 온천 연못 ‘바다지옥(우미지고쿠)’', '한국어 설명이 유쾌한 ‘가마도지옥’ & 온천 증기 계란·사이다'],
      stay: '약 2시간 30분',
      tip: '7곳을 다 돌기보다 가장 예쁘고 알찬 ‘바다지옥 + 가마도지옥’ 2곳만 집중해서 보는 것이 효율적입니다.'
    },
    'f-d3-2': {
      wiki: [['ja', 'ひょうたん温泉'], ['en', 'Beppu_Onsen']],
      highlights: ['미슐랭 그린가이드 3스타 선정 벳푸 대표 당일치기 온천', '온천 모래찜질 · 폭포탕 · 대나무 증기탕 완비', '온천 증기로 쪄낸 담백한 ‘지옥찜’ 점심 식사'],
      stay: '약 2시간',
      tip: '효탄 온천 바로 앞 ‘칸나와’ 정류장에서 하카타행 고속버스를 바로 탈 수 있어 동선이 매끄럽습니다.'
    },
    'f-d3-3': {
      wiki: [['en', 'Hakata_Station'], ['en', 'Hakata_ramen']],
      highlights: ['벳푸에서 하카타역까지 고속버스 2시간 15분 직행 복귀', '하카타역 데잇토스 라멘거리 진한 돈코츠 라멘', '12/31 밤 구시다 신사 연말 제야의 종 분위기 체험'],
      stay: '복귀·저녁 3시간',
      tip: '12/31 밤 하카타역 주변 식당은 20~21시에 조기 마감하는 곳이 많으니 도착하자마자 식사하세요.'
    },
    'f-d4-1': {
      wiki: [['en', 'Kushida_Shrine'], ['en', 'Ohori_Park']],
      highlights: ['하카타의 수호신 구시다 신사에서 1월 1일 하츠모데 체험', '도심 속 대형 호수 오호리 공원 겨울 산책', '호수 전망 스타벅스에서 여유로운 새해 첫 커피'],
      stay: '약 1시간 30분',
      tip: '구시다 신사 경내의 거대한 축제 수레 ‘카자리야마카사’는 연중 전시되어 있어 볼거리가 풍부합니다.'
    },
    'f-d4-2': {
      wiki: [['en', 'LaLaport_Fukuoka']],
      highlights: ['1월 1일 신정에도 정상 영업하는 초대형 복합 쇼핑몰!', '광장에 우뚝 선 24.8m 실물 크기 뉴건담 포토존', '신년 복주머니(후쿠부쿠로) 세일 & 푸드코트 점심'],
      stay: '약 3시간',
      tip: '매 정시마다 뉴건담이 움직이고 빛나는 연출 쇼가 열리니 정시에 맞춰 광장에 나가 보세요!'
    },
    'f-d4-3': {
      wiki: [['en', 'Fukuoka_Airport']],
      highlights: ['후쿠오카 18:00 출발 → 청주 19:20 도착 (TW226)', '하카타역에서 국제선 직행버스 15분 만에 공항 도착', '면세점 명란젓·하카타 토오리몬·로이스 마지막 쇼핑'],
      stay: '수속·탑승 2시간',
      tip: '1월 1일 오후는 귀국 승객이 몰려 보안검색 줄이 길 수 있으니 출발 2시간 10분 전 도착을 권장합니다.'
    },

    // ================= JEJU =================
    'j-d1-1': {
      wiki: [['en', 'Jeju_International_Airport']],
      highlights: ['청주공항에서 1시간 10분 국내선 직항', '여권·입국심사 없이 10분 만에 수하물 찾고 바로 출발', '렌터카 하우스 셔틀(5~10분) 또는 급행버스 직행'],
      stay: '도착·인수 40분',
      tip: '연말 성수기 렌터카 인수는 대기 시간이 생길 수 있으니 모바일 사전 체크인 기능을 미리 완료해 두세요.'
    },
    'j-d1-2': {
      wiki: [['en', 'Aewol'], ['ko', '애월읍']],
      highlights: ['겨울에도 맑고 투명한 에메랄드빛 한담해안산책로', '바다 전망 카페거리(노티드·랜디스·봄날 등)', '따끈한 제주 고기국수와 문어 해물라면 점심'],
      stay: '약 2시간 30분',
      tip: '바람이 강하게 부는 날이 많으니 얇은 모자나 바람막이 외투를 챙기면 산책이 훨씬 쾌적합니다.'
    },
    'j-d1-3': {
      wiki: [['en', 'Hyeopjae_Beach'], ['ko', '오설록_티_뮤지엄']],
      highlights: ['비양도가 정면으로 보이는 협재 해수욕장 겨울 바다', '푸른 겨울 녹차밭이 펼쳐진 오설록 티 뮤지엄', '진한 말차 아이스크림 & 녹차 롤케이크 디저트'],
      stay: '약 2시간 30분',
      tip: '오설록 옆 이니스프리 제주하우스까지 함께 둘러보고, 곶자왈 산책로에서 사진을 남겨보세요.'
    },
    'j-d1-4': {
      wiki: [['en', 'Jeju_Black_pig'], ['ko', '제주흑돼지']],
      highlights: ['연탄불에 두툼하게 구워 멜젓에 찍어 먹는 제주 흑돼지 근고기', '겨울 밤 애월·협재 오션뷰 숙소에서 1박차 휴식'],
      stay: '저녁·1박',
      tip: '인기 흑돼지 식당(숙성도 등)은 캐치테이블 원격 줄서기를 미리 걸어두면 대기 시간을 크게 줄일 수 있습니다.'
    },
    'j-d2-1': {
      wiki: [['en', 'Hallasan'], ['ko', '1100고지_습지']],
      highlights: ['등산 없이 차·버스로 만나는 한라산 겨울 상고대·눈꽃 설경', '평탄한 나무 데크길(20~30분 코스)로 초행자도 부담 없음', '기상 통제 시 어리목·사려니숲길로 유연하게 대체'],
      stay: '약 1시간 30분',
      tip: '겨울 1100고지 주차장은 오전 10시 이후 매우 혼잡하니 9시~9시 30분 도착을 추천합니다!'
    },
    'j-d2-2': {
      wiki: [['ko', '카멜리아_힐'], ['en', 'Camellia_japonica']],
      highlights: ['12월 말~1월 초 절정을 맞는 동양 최대 동백 수목원', '바닥까지 붉게 물든 동백꽃 길과 온실 카페', '중문 통갈치조림·전복뚝배기 점심과 완벽한 연계'],
      stay: '약 2시간 30분',
      tip: '입장권은 네이버 예약·제주패스 등으로 1시간 전 미리 구매하면 현장가보다 저렴하게 입장할 수 있습니다.'
    },
    'j-d2-3': {
      wiki: [['en', 'Sanbangsan'], ['ko', '산방산']],
      highlights: ['산방산 암벽이 정면으로 보이는 국내 유일 천연 탄산 노천탕', '피부에 탄산 기포가 뽀글뽀글 올라오는 특별한 온천수', '연말연시 연중무휴 정상 영업'],
      stay: '약 2시간',
      tip: '야외 노천탕은 수영복 착용이 필수입니다(현장 대여 가능하지만 개인 수영복 지참 시 비용 절약!).'
    },
    'j-d2-4': {
      wiki: [['ko', '서귀포_매일올레시장'], ['en', 'Seogwipo']],
      highlights: ['겨울 제철 대방어회 · 딱새우회 · 흑돼지 꼬치 · 마농치킨', '활기찬 서귀포 야시장 먹거리 투어', '중문·서귀포 호텔에서 2박차 숙박'],
      stay: '저녁·2박',
      tip: '시장에서 회와 먹거리를 포장해 호텔에서 편하게 즐기는 것도 아주 인기 있는 코스입니다.'
    },
    'j-d3-1': {
      wiki: [['en', 'Camellia_japonica'], ['ko', '남원읍']],
      highlights: ['동글동글한 애기동백 나무가 가득한 겨울 제주 최고 포토 스팟', '인근 감귤밭 체험 및 따뜻한 수제 귤차 카페'],
      stay: '약 2시간',
      tip: '오전 10시 전후 방문하면 빛이 예쁘고 대기 줄 없이 동백 포토존에서 인생샷을 남길 수 있습니다.'
    },
    'j-d3-2': {
      wiki: [['en', 'Seopjikoji'], ['ko', '섭지코지']],
      highlights: ['탁 트인 해안 절벽과 등대, 바다 건너 성산일출봉 절경', '성산 해녀의집 전복죽·성게미역국 점심', '광치기해변 검은 모래 해변 산책'],
      stay: '약 2시간 30분',
      tip: '섭지코지는 바닷바람이 매우 세므로 장갑과 목도리를 꼭 착용하고 산책하세요.'
    },
    'j-d3-3': {
      wiki: [['en', 'Seongsan_Ilchulbong']],
      highlights: ['유네스코 세계자연유산 성산일출봉 해넘이 감상', '12/31 밤 성산일출축제 연말 분위기 체험', '1/1 새해 일출을 위해 성산 인근에서 3박차 숙박'],
      stay: '해넘이·3박',
      tip: '12/31 밤 성산 인근에 묵으면 다음 날 새벽 교통체증 없이 걸어서 일출 명당에 갈 수 있습니다.'
    },
    'j-d4-1': {
      wiki: [['en', 'Seongsan_Ilchulbong']],
      highlights: ['2027년 1월 1일 오전 7시 36분경 새해 첫 일출!', '성산일출봉 정상 또는 무료 광치기해변에서 바다 일출 감상'],
      stay: '약 1시간 30분',
      tip: '1월 1일 성산일출봉 정상 등반은 사전 예약/인원 제한이 걸릴 수 있으니 광치기해변 일출도 훌륭한 대안입니다.'
    },
    'j-d4-2': {
      wiki: [['ko', '함덕해수욕장'], ['en', 'Jeju_Island']],
      highlights: ['일출 후 뜨끈한 제주 고사리해장국 또는 보말칼국수 아침', '겨울에도 에메랄드빛이 빛나는 함덕 서우봉 해변 & 오션뷰 카페'],
      stay: '약 2시간 30분',
      tip: '함덕 해변 델문도 카페는 바다 바로 위에 지어져 새해 첫 커피를 마시기에 최고입니다.'
    },
    'j-d4-3': {
      wiki: [['ko', '제주동문재래시장'], ['en', 'Jeju_International_Airport']],
      highlights: ['한라봉·레드향·천혜향·오메기떡·감귤초콜릿 선물 쇼핑', '공항에서 차로 12분 거리라 마지막 코스로 완벽', '18:00 제주 출발 → 19:10 청주공항 도착'],
      stay: '쇼핑·귀국',
      tip: '한라봉·레드향 상자는 시장에서 택배로 집에 바로 보내면 두 손 가볍게 비행기에 탈 수 있습니다!'
    },

    // ================= TOKYO (FINALIZED 1일차 + 노는날1 + 디즈니/하코네 + 떠나는날) =================
    't-d1-1': {
      wiki: [['en', 'Narita_International_Airport']],
      highlights: ['청주공항 07:25 출발(RF392) → 09:35 나리타 제3터미널 도착', '아사쿠사 스카이액세스 55분 직행(1,380엔) / 우에노 스카이라이너 41분 직행(2,310엔)'],
      stay: '도착·이동 1시간 30분',
      tip: '제3터미널에서 제2터미널 지하 철도역까지는 무료 셔틀(5분) 또는 도보(12분)로 이동합니다.'
    },
    't-d1-2': {
      wiki: [['en', 'Sensō-ji']],
      highlights: ['거대한 붉은 제등 카미나리몬 & 나카미세 거리 간식 투어', '도쿄 최고(最古) 사찰 센소지 본당 참배 & 아사쿠사 텐동 점심'],
      stay: '약 2시간 30분',
      tip: '아사쿠사역 1번 출구로 나오면 도보 1분 만에 바로 카미나리몬 정면입니다!'
    },
    't-d1-3': {
      wiki: [['en', 'Asakusa_Culture_Tourist_Information_Center'], ['en', 'Sensō-ji']],
      highlights: ['연중무휴 무료 개방 (09:00~22:00) · 예약 불필요', '8층 전망 테라스에서 센소지·나카미세 거리·도쿄 스카이트리 한눈에 조망'],
      stay: '약 50분',
      tip: '카미나리몬 바로 맞은편 건물! 8층 테라스에서 찍는 센소지 전경이 최고의 무료 인생샷 스팟입니다.'
    },
    't-d1-4': {
      wiki: [['en', 'Tokyo_Skytree'], ['en', 'Sumida_River']],
      highlights: ['아사쿠사 선착장에서 타는 미래형 스미다강 수상버스(호타루나·히미코)', '634m 도쿄 스카이트리 야경 & 소라마치 식당가·쇼핑몰'],
      stay: '약 3시간',
      tip: '12/29~1/1 수상버스는 일부 노선 휴항 가능성이 있으니 출발 전 suijobus.co.jp에서 운항 여부를 꼭 확인하세요!'
    },
    't-d2-1': {
      wiki: [['en', 'Meiji_Shrine'], ['en', 'Takeshita_Street']],
      highlights: ['12/30은 1/1과 달리 한적하게 걷는 메이지신궁 숲길', '다케시타 거리 · 오모테산도 · 캣스트리트 도보 쇼핑'],
      stay: '약 3시간 30분',
      tip: '오모테산도에서 남쪽으로 15분만 걸으면 시부야로 바로 이어져 전철 환승이 필요 없습니다.'
    },
    't-d2-2': {
      wiki: [['en', 'Shibuya_Scramble_Square'], ['en', 'Shibuya_Crossing']],
      highlights: ['229m 오픈에어 옥상에서 붉은 노을(16:35)과 360도 도쿄 야경', '방문일 14일 전(2주 전) 00:00 오픈! → 12/30 방문은 12/16 00:00(15일 밤 12시)', '2026.11.19부터 해외 예매자는 일행 전원 여권 원본 제시 필수'],
      stay: '약 3시간 30분',
      tip: '모자·목도리·가방은 옥상 반입 불가(14층 반환 코인락커 보관)! 일행 전원 여권 원본을 꼭 지참하세요.'
    },
    't-d2-3': {
      wiki: [['en', 'Shinjuku'], ['en', 'Yakitori']],
      highlights: ['신주쿠 3D 고양이 전광판 & 가부키초 고질라 헤드 야경', '레트로 감성 오모이데요코초 야키토리 + 돈키호테 쇼핑'],
      stay: '약 3시간',
      tip: '오모이데요코초 작은 야키토리 노포는 현금만 받는 곳이 많으니 1,000엔권 현금을 챙기세요.'
    },
    't-d3-1': {
      wiki: [['en', 'Tokyo_Disneyland']],
      highlights: ['JR 게이요선 마이하마역 하차 도보 5분', '08:15~08:30 보안검색 줄 도착 시 오전 인기 기구 대기 최소화'],
      stay: '이동 45분',
      tip: '도쿄역에서 게이요선 환승 통로가 꽤 길어(도보 10분) 여유 있게 움직이세요!'
    },
    't-d3-2': {
      wiki: [['en', 'Tokyo_Disneyland']],
      highlights: ['12/31 09:00~21:00 정상 영업! (성인 11,900엔 · 사전 예매 필수)', '미녀와 야수 · 베이맥스(DPA) · 스플래시 마운틴 · 주간 퍼레이드'],
      stay: '약 6시간',
      tip: '입장하자마자 공식 앱에서 DPA(유료 우선탑승)와 레스토랑 모바일 오더를 먼저 잡으세요!'
    },
    't-d3-3': {
      wiki: [['en', 'Cinderella_Castle'], ['en', 'Tokyo_Disneyland']],
      highlights: ['야간 일렉트리컬 퍼레이드 & 신데렐라성 프로젝션 쇼', '20:30경 먼저 출발하면 귀가 전철 혼잡을 피할 수 있습니다'],
      stay: '약 3시간 30분',
      tip: '12/31 밤 늦게는 호텔 주변 식당이 닫으므로 편의점 야식·컵소바를 미리 챙겨두세요.'
    },
    't-d3-h1': {
      wiki: [['en', 'Odakyu_Romancecar'], ['en', 'Hakone-Yumoto_Station']],
      highlights: ['겨울 하코네 로프웨이 16:15 마감 대비 아침 8시 전 신주쿠 출발!', '하코네 프리패스 2일권(7,100엔) + 로망스카 85분 직행'],
      stay: '이동 2시간',
      tip: '신주쿠 오다큐 서쪽 출구 1층에서 프리패스를 사면 하코네 모든 교통이 무제한입니다.'
    },
    't-d3-h2': {
      wiki: [['en', 'Ōwakudani'], ['en', 'Hakone_Shrine']],
      highlights: ['등산전차 → 케이블카 → 로프웨이로 오와쿠다니 화산 계곡 & 검은 달걀', '아시노코 호수 해적선 & 하코네 신사 주홍빛 수상 도리이'],
      stay: '약 3시간 30분',
      tip: '맑은 겨울 날 로프웨이와 해적선 위에서 설산 후지산이 선명하게 보입니다!'
    },
    't-d3-h3': {
      wiki: [['en', 'Hakone'], ['en', 'Onsen']],
      highlights: ['하코네유모토역 무료 셔틀 3분 ‘하코네 유료’ 숲속 노천온천(1,700엔)', '프라이빗 가족탕 대여 가능 · 온천 후 신주쿠 복귀 (또는 료칸 1박)'],
      stay: '약 2시간 30분',
      tip: '당일치기로 다녀오면 캐리어를 옮길 필요 없이 아사쿠사/우에노 3박 연박으로 매우 편합니다.'
    },
    't-d4-1': {
      wiki: [['en', 'Ameya-Yokochō'], ['en', 'Tokyo_Station']],
      highlights: ['1/1에도 정상 영업하는 우에노 아메요코 시장 · 돈키호테 · 도쿄역', '도쿄 바나나 · 뉴욕 퍼펙트 치즈 · 드럭스토어 기념품 총정리'],
      stay: '약 4시간 30분',
      tip: '14:30까지는 쇼핑을 마치고 액체류·면세품을 위탁 캐리어에 깔끔하게 패킹하세요!'
    },
    't-d4-2': {
      wiki: [['en', 'Skyliner']],
      highlights: ['게이세이 우에노역 → 스카이라이너 41분 만에 나리타 공항 직행!', '온라인 사전 예매 시 편도 2,310엔 할인'],
      stay: '이동 55분',
      tip: '15:10 전후 스카이라이너를 타면 16:00 공항 도착으로 아주 여유롭게 수속합니다.'
    },
    't-d4-3': {
      wiki: [['en', 'Narita_International_Airport']],
      highlights: ['면세 화장품·액체류 밀봉 봉투 그대로 위탁 캐리어에 패킹 후 수속', '보안검색 후 출국장 세관 면세 키오스크(여권 스캔) 필수 통과!'],
      stay: '수속·출국 2시간 45분',
      tip: '18:55 나리타 출발(RF323) → 21:30 청주공항 도착! 면세 소모품 봉투는 일본 내에서 절대 뜯지 마세요.'
    }
  };

  // Detect which page we are on
  const path = location.pathname.toLowerCase();
  const pagePrefix = path.includes('sapporo') ? 's-' : path.includes('fukuoka') ? 'f-' : path.includes('jeju') ? 'j-' : path.includes('tokyo') ? 't-' : '';
  const wikiCache = {};

  function getDetailKey(itemId) {
    return pagePrefix ? pagePrefix + itemId : itemId;
  }

  async function fetchWikiPhoto(wikiPairs) {
    if (!wikiPairs || !wikiPairs.length) return null;
    const cacheKey = wikiPairs.map(p => p.join(':')).join('|');
    if (cacheKey in wikiCache) return wikiCache[cacheKey];

    for (const [lang, title] of wikiPairs) {
      try {
        const res = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
        if (!res.ok) continue;
        const data = await res.json();
        const img = (data.thumbnail && data.thumbnail.source) || (data.originalimage && data.originalimage.source);
        if (img) {
          // Request a crisp 800px thumbnail if it's a Wikimedia thumb URL
          const hiRes = img.replace(/\/\d+px-/, '/800px-');
          const result = { src: hiRes, fallback: img, extract: data.extract || '', wikiUrl: data.content_urls?.desktop?.page || '' };
          wikiCache[cacheKey] = result;
          return result;
        }
      } catch (e) { /* try next */ }
    }
    wikiCache[cacheKey] = null;
    return null;
  }

  // Inject Modal CSS
  const style = document.createElement('style');
  style.textContent = `
    .detail-trigger-btn {
      border: 1px solid #d0dde8;
      background: #ffffff;
      color: #102433;
      padding: 3px 9px;
      border-radius: 5px;
      font-size: 0.76rem;
      font-weight: 700;
      cursor: pointer;
      font-family: inherit;
      margin-left: auto;
      transition: background 0.15s, border-color 0.15s;
      white-space: nowrap;
    }
    .detail-trigger-btn:hover {
      background: #eaf2f8;
      border-color: #1b5e7a;
      color: #1b5e7a;
    }
    .spot-thumb-wrap {
      width: 100%;
      height: 156px;
      border-radius: 8px;
      overflow: hidden;
      background: linear-gradient(120deg, #e8eff5 25%, #f3f7fa 50%, #e8eff5 75%);
      margin-bottom: 12px;
      position: relative;
      cursor: pointer;
    }
    .spot-thumb-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.25s ease;
    }
    .spot-thumb-wrap:hover img {
      transform: scale(1.03);
    }
    .spot-thumb-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      color: #728594;
    }
    .spot-actions-pair {
      display: flex;
      gap: 6px;
    }
    .spot-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(16, 36, 51, 0.62);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .spot-modal-backdrop.open {
      display: flex;
    }
    .spot-modal {
      background: #ffffff;
      border-radius: 14px;
      max-width: 600px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 50px rgba(16, 36, 51, 0.35);
      position: relative;
      font-family: 'NanumSquare', sans-serif;
      word-break: keep-all;
    }
    .spot-modal-hero {
      width: 100%;
      height: 250px;
      background: #e6eef5;
      position: relative;
      overflow: hidden;
    }
    .spot-modal-hero img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .spot-modal-close {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: none;
      background: rgba(16, 36, 51, 0.78);
      color: #ffffff;
      font-size: 1.15rem;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .spot-modal-close:hover {
      background: rgba(16, 36, 51, 0.95);
    }
    .spot-modal-body {
      padding: 20px 22px 24px;
    }
    .spot-modal-meta {
      font-size: 0.8rem;
      font-weight: 700;
      color: #1b5e7a;
      margin-bottom: 4px;
    }
    .spot-modal-title {
      font-size: 1.3rem;
      font-weight: 800;
      color: #102433;
      margin-bottom: 10px;
      line-height: 1.35;
    }
    .spot-modal-desc {
      font-size: 0.9rem;
      color: #4e6272;
      line-height: 1.72;
      margin-bottom: 14px;
    }
    .spot-modal-box {
      background: #f4f7fa;
      border-radius: 10px;
      padding: 13px 15px;
      margin-bottom: 12px;
    }
    .spot-modal-box h5 {
      font-size: 0.85rem;
      font-weight: 800;
      color: #102433;
      margin-bottom: 6px;
    }
    .spot-modal-list {
      margin: 0;
      padding-left: 18px;
      font-size: 0.86rem;
      color: #314757;
      line-height: 1.7;
    }
    .spot-modal-tip {
      background: #e5f4ef;
      color: #1e5c49;
      border-radius: 8px;
      padding: 11px 14px;
      font-size: 0.85rem;
      line-height: 1.68;
      margin-bottom: 16px;
    }
    .spot-modal-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .spot-modal-actions a,
    .spot-modal-actions button {
      flex: 1;
      min-width: 140px;
      text-align: center;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 0.86rem;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      font-family: inherit;
    }
    .sm-btn-primary {
      background: #102433;
      color: #ffffff;
      border: none;
    }
    .sm-btn-secondary {
      background: #eef5fc;
      color: #1558b0;
      border: 1px solid #c5daf0;
    }
    @media (max-width: 640px) {
      .spot-modal-hero { height: 200px; }
      .spot-modal-body { padding: 16px 16px 20px; }
    }

    /* Mobile Sticky Split View: Keep Map Pinned at Top While Scrolling All 4 Days */
    .mobile-map-toggle {
      display: none;
    }
    @media (max-width: 1024px) {
      .workspace {
        display: flex !important;
        flex-direction: column !important;
        gap: 16px !important;
      }
      .map-panel {
        order: -1 !important;
        position: sticky !important;
        top: 52px !important;
        z-index: 800 !important;
        box-shadow: 0 8px 20px rgba(16, 36, 51, 0.14);
        border-color: #bfd0de !important;
      }
      .map-panel #trip-map,
      .map-panel #google-map {
        height: 245px !important;
        transition: height 0.2s ease;
      }
      .map-panel.map-expanded #trip-map,
      .map-panel.map-expanded #google-map {
        height: 410px !important;
      }
      .map-panel.map-collapsed #trip-map,
      .map-panel.map-collapsed #google-map {
        height: 0 !important;
      }
      .map-panel .map-toolbar {
        padding: 8px 12px !important;
        gap: 6px !important;
      }
      .map-panel .map-legend {
        font-size: 0.74rem !important;
        gap: 8px !important;
      }
      .map-panel .map-footer-tip {
        display: none !important;
      }
      .mobile-map-toggle {
        display: inline-flex;
        align-items: center;
        border: 1px solid #bfd0de;
        background: #eaf2f8;
        color: #102433;
        padding: 5px 9px;
        border-radius: 6px;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
        font-family: inherit;
      }
    }
    @media (max-width: 640px) {
      .map-panel {
        top: 82px !important;
      }
      .map-panel #trip-map,
      .map-panel #google-map {
        height: 225px !important;
      }
    }
  `;
  document.head.appendChild(style);

  // Create Modal DOM
  const backdrop = document.createElement('div');
  backdrop.className = 'spot-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.innerHTML = `
    <div class="spot-modal">
      <div class="spot-modal-hero" id="sm-hero">
        <div class="spot-thumb-placeholder">사진 불러오는 중...</div>
        <button class="spot-modal-close" id="sm-close" aria-label="닫기">×</button>
      </div>
      <div class="spot-modal-body">
        <div class="spot-modal-meta" id="sm-meta"></div>
        <h3 class="spot-modal-title" id="sm-title"></h3>
        <p class="spot-modal-desc" id="sm-desc"></p>
        <div class="spot-modal-box">
          <h5>핵심 포인트 · 볼거리</h5>
          <ul class="spot-modal-list" id="sm-highlights"></ul>
        </div>
        <div class="spot-modal-box" id="sm-transit-box">
          <h5 id="sm-transit-label">이동 방법</h5>
          <div id="sm-transit" style="font-size:0.85rem; color:#314757; line-height:1.7;"></div>
        </div>
        <div class="spot-modal-tip" id="sm-tip"></div>
        <div class="spot-modal-actions">
          <button class="sm-btn-primary" id="sm-locate">지도에서 위치 보기</button>
          <a class="sm-btn-secondary" id="sm-gmap" href="#" target="_blank" rel="noopener">구글 지도 사진·리뷰 ↗</a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  function closeModal() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) closeModal();
  });
  document.getElementById('sm-close').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
  });

  async function openSpotModal(itemId) {
    if (typeof ITINERARY === 'undefined') return;
    const item = ITINERARY.find(i => i.id === itemId);
    if (!item) return;

    const detail = SPOT_DETAILS[getDetailKey(item.id)] || {};
    const heroEl = document.getElementById('sm-hero');
    heroEl.innerHTML = `<div class="spot-thumb-placeholder">여행지 사진 불러오는 중...</div><button class="spot-modal-close" id="sm-close-inner" aria-label="닫기">×</button>`;
    document.getElementById('sm-close-inner').addEventListener('click', closeModal);

    document.getElementById('sm-meta').textContent = `Day ${item.day} · ${item.time} (${detail.stay || item.duration})`;
    document.getElementById('sm-title').textContent = item.title;
    document.getElementById('sm-desc').innerHTML = item.desc;

    const hlList = document.getElementById('sm-highlights');
    hlList.innerHTML = (detail.highlights || ['지도에서 위치를 확인하고 세부 이동법을 참고하세요.'])
      .map(h => `<li>${h}</li>`).join('');

    const mode = typeof currentMode !== 'undefined' ? currentMode : 'transit';
    document.getElementById('sm-transit-label').textContent = mode === 'car' ? '🚗 렌터카 이동 방법' : '🚆 대중교통 이동 방법';
    document.getElementById('sm-transit').innerHTML = mode === 'car' ? item.car : item.transit;

    const tipEl = document.getElementById('sm-tip');
    if (detail.tip) {
      tipEl.style.display = 'block';
      tipEl.innerHTML = `<strong>초행자 꿀팁:</strong> ${detail.tip}`;
    } else {
      tipEl.style.display = 'none';
    }

    const gmapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.title.replace(/\(.*?\)/g, '').trim() + ' ' + item.lat + ',' + item.lng)}`;
    document.getElementById('sm-gmap').href = gmapUrl;

    const locateBtn = document.getElementById('sm-locate');
    locateBtn.onclick = () => {
      closeModal();
      if (typeof currentDay !== 'undefined' && currentDay !== 'all' && String(currentDay) !== String(item.day)) {
        const allTab = document.querySelector('.day-tab[data-day="all"]');
        if (allTab) allTab.click();
      }
      document.getElementById('schedule-map').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        if (typeof highlightItem === 'function') highlightItem(item.id, true);
      }, 320);
    };

    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Load real photo asynchronously
    const photo = await fetchWikiPhoto(detail.wiki);
    if (photo && photo.src) {
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = item.title;
      img.onerror = () => {
        if (photo.fallback && img.src !== photo.fallback) {
          img.src = photo.fallback;
        }
      };
      heroEl.innerHTML = '';
      heroEl.appendChild(img);
      const closeBtn = document.createElement('button');
      closeBtn.className = 'spot-modal-close';
      closeBtn.setAttribute('aria-label', '닫기');
      closeBtn.textContent = '×';
      closeBtn.addEventListener('click', closeModal);
      heroEl.appendChild(closeBtn);
    } else {
      const ph = heroEl.querySelector('.spot-thumb-placeholder');
      if (ph) ph.innerHTML = `아래 <b>구글 지도 사진·리뷰</b> 버튼에서 현장 사진을 확인하세요`;
    }
  }

  // Enhance Timetable items with "사진·상세" button
  function enhanceTimetable() {
    document.querySelectorAll('.timeline-item').forEach(el => {
      const head = el.querySelector('.tl-head');
      if (!head || head.querySelector('.detail-trigger-btn')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'detail-trigger-btn';
      btn.textContent = '📷 사진·상세';
      btn.addEventListener('click', e => {
        e.stopPropagation();
        openSpotModal(el.dataset.id);
      });
      head.appendChild(btn);
    });
  }

  // Enhance Spot cards with real thumbnail photos & "사진·상세" button
  function enhanceSpots() {
    document.querySelectorAll('.spot-card').forEach(card => {
      const locBtn = card.querySelector('.locate-btn');
      if (!locBtn) return;
      const itemId = locBtn.dataset.item;
      if (!itemId) return;

      // Add detail button next to locate button
      if (!card.querySelector('.spot-actions-pair')) {
        const pair = document.createElement('div');
        pair.className = 'spot-actions-pair';
        const dBtn = document.createElement('button');
        dBtn.type = 'button';
        dBtn.className = 'detail-trigger-btn';
        dBtn.style.marginLeft = '0';
        dBtn.textContent = '📷 상세';
        dBtn.addEventListener('click', () => openSpotModal(itemId));
        locBtn.parentNode.insertBefore(pair, locBtn);
        pair.appendChild(dBtn);
        pair.appendChild(locBtn);
      }

      // Add photo thumbnail at top of card
      if (!card.querySelector('.spot-thumb-wrap')) {
        const thumbWrap = document.createElement('div');
        thumbWrap.className = 'spot-thumb-wrap';
        thumbWrap.innerHTML = `<div class="spot-thumb-placeholder">사진 불러오는 중...</div>`;
        thumbWrap.addEventListener('click', () => openSpotModal(itemId));
        card.insertBefore(thumbWrap, card.firstChild);

        const detail = SPOT_DETAILS[getDetailKey(itemId)];
        if (detail && detail.wiki) {
          fetchWikiPhoto(detail.wiki).then(photo => {
            if (photo && photo.src) {
              const img = document.createElement('img');
              img.src = photo.src;
              img.alt = card.querySelector('h4')?.textContent || '';
              img.loading = 'lazy';
              img.onerror = () => {
                if (photo.fallback && img.src !== photo.fallback) img.src = photo.fallback;
              };
              thumbWrap.innerHTML = '';
              thumbWrap.appendChild(img);
            } else {
              thumbWrap.innerHTML = `<div class="spot-thumb-placeholder">클릭해서 상세 정보 보기</div>`;
            }
          });
        }
      }
    });
  }

  // Inject Accommodation-by-Night Summary + Compare Link into each destination page
  const STAY_PLANS = {
    '': {
      title: '숙박 일차별 추천 (히로시마 3박)',
      nights: [
        '<b>1박차 (12/29 화):</b> 히로시마 시내 가미야초·혼도리 (비즈니스 호텔, 1인 약 9~11만 원)',
        '<b>2박차 (12/30 수):</b> 히로시마 시내 연박 <i>또는</i> 미야하마 온천 료칸 1박 업그레이드',
        '<b>3박차 (12/31 목):</b> 히로시마 시내 (1/1 슈케이엔·공항 리무진 이동 편리)'
      ]
    },
    's-': {
      title: '숙박 일차별 추천 (삿포로 2박 + 노보리베츠 료칸 1박)',
      nights: [
        '<b>1박차 (12/29 화):</b> 삿포로역 또는 오도리·스스키노 시내 호텔 (1인 약 11~14만 원)',
        '<b>2박차 (12/30 수):</b> 삿포로 시내 연박 (오타루·조잔케이 당일치기 거점)',
        '<b>3박차 (12/31 목):</b> 노보리베츠 온천 료칸 1박 (조·석식 2식 포함 · 연말 휴무 완벽 해결!)'
      ]
    },
    'f-': {
      title: '숙박 일차별 추천 (하카타 2박 + 유후인 료칸 1박)',
      nights: [
        '<b>1박차 (12/29 화):</b> 하카타역 인근 시내 호텔 (공항 15분 · 다자이후·유후인 버스 최적)',
        '<b>2박차 (12/30 수):</b> 유후인 프라이빗 노천탕 온천 료칸 1박 (조·석식 가이세키 포함)',
        '<b>3박차 (12/31 목):</b> 하카타역 인근 시내 호텔 (1/1 라라포트·공항 이동 편리)'
      ]
    },
    'j-': {
      title: '숙박 일차별 추천 (서부 1박 + 남부 1박 + 성산 1박)',
      nights: [
        '<b>1박차 (12/29 화):</b> 서부 애월·협재 오션뷰 호텔/펜션 (1인 약 7~9만 원)',
        '<b>2박차 (12/30 수):</b> 서귀포 중문·산방산 인근 리조트/호텔 (1인 약 8~11만 원)',
        '<b>3박차 (12/31 목):</b> 성산일출봉 바로 인근 숙소 (1/1 새해 일출 도보 접근!)'
      ]
    },
    't-': {
      title: '숙박 일차별 추천 (신주쿠 1박 + 하코네 료칸 1박 + 우에노 1박)',
      nights: [
        '<b>1박차 (12/29 화):</b> 신주쿠역 인근 호텔 (시부야·하라주쿠 접근 + 다음 날 로망스카 출발 거점)',
        '<b>2박차 (12/30 수):</b> 하코네 유모토 / 고라 온천 료칸 1박 (조·석식 가이세키 + 노천탕)',
        '<b>3박차 (12/31 목):</b> 우에노 또는 아사쿠사 호텔 (1/1 스카이라이너 41분 공항 직행 최적!)'
      ]
    }
  };

  function injectStaySummary() {
    const totalBox = document.querySelector('.total-budget');
    const stay = STAY_PLANS[pagePrefix];
    if (!totalBox || !stay || document.getElementById('stay-plan-box')) return;

    const div = document.createElement('div');
    div.id = 'stay-plan-box';
    div.style.cssText = 'margin-top:20px; background:#ffffff; border:1px solid #d6e0ea; border-radius:12px; padding:18px 22px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;';
    div.innerHTML = `
      <div style="flex:1; min-width:260px;">
        <h4 style="font-size:1rem; font-weight:800; color:#102433; margin-bottom:6px;">🏨 ${stay.title}</h4>
        <div style="font-size:0.86rem; color:#4e6272; line-height:1.75;">
          ${stay.nights.join('<br />')}
        </div>
      </div>
      <a href="compare.html" style="text-decoration:none; background:#1b5e7a; color:#ffffff; padding:10px 16px; border-radius:8px; font-size:0.86rem; font-weight:700; white-space:nowrap;">
        5개 여행지 예산·일정 한눈에 비교 ↗
      </a>
    `;
    totalBox.parentNode.insertBefore(div, totalBox);
  }

  function initMobileStickyMap() {
    const mapPanel = document.querySelector('.map-panel');
    const actions = document.querySelector('.map-actions');
    if (!mapPanel || !actions || document.getElementById('mobile-map-size-btn')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'mobile-map-size-btn';
    btn.className = 'mobile-map-toggle';
    btn.textContent = '지도 크게';
    let state = 0; // 0: normal(225px), 1: expanded(410px), 2: collapsed(0px)

    btn.addEventListener('click', () => {
      state = (state + 1) % 3;
      mapPanel.classList.toggle('map-expanded', state === 1);
      mapPanel.classList.toggle('map-collapsed', state === 2);
      btn.textContent = state === 0 ? '지도 크게' : state === 1 ? '지도 접기' : '지도 펼치기';
      setTimeout(() => {
        if (typeof map !== 'undefined' && map && map.invalidateSize) map.invalidateSize();
      }, 220);
    });
    actions.appendChild(btn);

    // If user taps a timetable item while map is collapsed, automatically re-open it
    const tl = document.getElementById('timetable-container');
    if (tl) {
      tl.addEventListener('click', () => {
        if (state === 2) {
          state = 0;
          mapPanel.classList.remove('map-collapsed', 'map-expanded');
          btn.textContent = '지도 크게';
          setTimeout(() => {
            if (typeof map !== 'undefined' && map && map.invalidateSize) map.invalidateSize();
          }, 220);
        }
      });
    }
  }

  // Observe DOM updates (when user switches Day tabs, Mode, or Spot category filters)
  function initEnhancers() {
    enhanceTimetable();
    enhanceSpots();
    injectStaySummary();
    initMobileStickyMap();

    const tlContainer = document.getElementById('timetable-container');
    if (tlContainer) {
      new MutationObserver(enhanceTimetable).observe(tlContainer, { childList: true });
    }
    const spotsContainer = document.getElementById('spots-container');
    if (spotsContainer) {
      new MutationObserver(enhanceSpots).observe(spotsContainer, { childList: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEnhancers);
  } else {
    initEnhancers();
  }
})();
