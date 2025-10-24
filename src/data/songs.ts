export interface Song {
  id: number;
  title: string;
  artist: string;
  movie: string;
  year: number;
  soundcloudUrl: string;
}

// Re-export song lists
export { contemporarySongs } from "./contemporarySongs";
export { oldSongs } from "./oldSongs";

export const songs: Song[] = [
  {
    id: 1,
    title: "Tujhe Dekha To",
    artist: "Lata Mangeshkar, Kumar Sanu",
    movie: "Dilwale Dulhania Le Jayenge",
    year: 1995,
    soundcloudUrl:
      "https://soundcloud.com/innocentistrings/tujhe-dekha-toh-dilwale-dulhania-le-jayenge",
  },
  {
    id: 2,
    title: "Pehla Nasha",
    artist: "Udit Narayan, Sadhana Sargam",
    movie: "Jo Jeeta Wohi Sikandar",
    year: 1992,
    soundcloudUrl:
      "https://soundcloud.com/shraddha-rairikar/pehla-nasha-jo-jeeta-wohi",
  },
  {
    id: 3,
    title: "Didi Tera Devar Deewana",
    artist: "Lata Mangeshkar, S. P. Balasubrahmanyam",
    movie: "Hum Aapke Hain Koun",
    year: 1994,
    soundcloudUrl:
      "https://soundcloud.com/dj-mahit-dj/didi_tera_devar_deewana-remix",
  },
  {
    id: 4,
    title: "Pehla Pehla Pyar",
    artist: "S. P. Balasubrahmanyam",
    movie: "Hum Aapke Hain Koun",
    year: 1994,
    soundcloudUrl:
      "https://soundcloud.com/gurbachanthesinger/pehla-pehla-pyar-hai-hum-aapke-hain-koun-salman-khan-madhuri-dixit-gurbachan-singh",
  },
  {
    id: 5,
    title: "Chaiyya Chaiyya",
    artist: "Sukhwinder Singh, Sapna Awasthi",
    movie: "Dil Se",
    year: 1998,
    soundcloudUrl:
      "https://soundcloud.com/muhammadaliworld/chaiyya-chaiyya-dil-se-high-quality",
  },
  {
    id: 6,
    title: "Kuch Kuch Hota Hai",
    artist: "Udit Narayan, Alka Yagnik",
    movie: "Kuch Kuch Hota Hai",
    year: 1998,
    soundcloudUrl:
      "https://soundcloud.com/user-883907915-446548181/kuch-kuch-hota-hai",
  },
  {
    id: 7,
    title: "Tum Paas Aaye",
    artist: "Udit Narayan, Alka Yagnik, Kavita Krishnamurthy",
    movie: "Kuch Kuch Hota Hai",
    year: 1998,
    soundcloudUrl:
      "https://soundcloud.com/manahil-mehmood-malik/saajanji_ghar_aaye_full_video",
  },
  {
    id: 8,
    title: "Ole Ole",
    artist: "Abhijeet",
    movie: "Yeh Dillagi",
    year: 1994,
    soundcloudUrl:
      "https://soundcloud.com/fanproj-studio/ole-ole-full-song-yeh-dillagi",
  },
  {
    id: 9,
    title: "Bahon Ke Darmiyan",
    artist: "Alka Yagnik, Hariharan",
    movie: "Khamoshi: The Musical",
    year: 1996,
    soundcloudUrl:
      "https://soundcloud.com/alka-yagnik-official/bahon-ke-darmiyan-khamoshi",
  },
  {
    id: 10,
    title: "Mera Dil Bhi Kitna Pagal Hai",
    artist: "Kumar Sanu, Alka Yagnik",
    movie: "Saajan",
    year: 1991,
    soundcloudUrl:
      "https://soundcloud.com/amanbariya1999/stebin-ben-mera-dil-bhi-kitna-pagal-hai-remix-aman-bariya-reeshav-saajan",
  },
  {
    id: 11,
    title: "Chura Ke Dil Mera",
    artist: "Kumar Sanu, Alka Yagnik",
    movie: "Main Khiladi Tu Anari",
    year: 1994,
    soundcloudUrl:
      "https://soundcloud.com/shoaibkhan321/chura-ke-dil-mera-mein-khiladi",
  },
  {
    id: 12,
    title: "Kali Kali Ankhen",
    artist: "Anu Malik, Kumar Sanu",
    movie: "Baazigar",
    year: 1993,
    soundcloudUrl:
      "https://soundcloud.com/sonia-saleem-353982482/ye-kali-kali-baazigar-1993",
  },
  {
    id: 13,
    title: "Ek Ho Gaye Hum Aur Tum",
    artist: "Udit Narayan, Alka Yagnik",
    movie: "Daag: The Fire",
    year: 1999,
    soundcloudUrl:
      "https://soundcloud.com/ashkingofficial/ek-ho-gaye-hum-aur-tum-hamma",
  },
  {
    id: 14,
    title: "Tip Tip Barsa Pani",
    artist: "Alka Yagnik, Udit Narayan",
    movie: "Mohra",
    year: 1994,
    soundcloudUrl: "https://soundcloud.com/abu-bakar-awan-3/tip-tip-barsa-pani",
  },
  {
    id: 15,
    title: "Mere Khwabon Mein Jo Aaye",
    artist: "Kavita Krishnamurthy, Kumar Sanu",
    movie: "Dilwale Dulhania Le Jayenge",
    year: 1995,
    soundcloudUrl: "https://soundcloud.com/djsharukh/bollywood-mashup",
  },
  {
    id: 16,
    title: "Kal Ho Naa Ho",
    artist: "Sonu Nigam",
    movie: "Kal Ho Naa Ho",
    year: 2003,
    soundcloudUrl: "https://soundcloud.com/nioooir/kal-ho-naa-ho",
  },
  {
    id: 17,
    title: "Kuch To Hua Hai",
    artist: "Alka Yagnik, Shaan",
    movie: "Kal Ho Naa Ho",
    year: 2003,
    soundcloudUrl:
      "https://soundcloud.com/babur-mansoor/kuch-to-hua-hai-lyric-video",
  },
  {
    id: 18,
    title: "Suraj Hua Maddham",
    artist: "Alka Yagnik, Sonu Nigam",
    movie: "Kabhi Khushi Kabhie Gham",
    year: 2001,
    soundcloudUrl:
      "https://soundcloud.com/phillippiang/suraj-hua-madham-kabhi-khushi",
  },
  {
    id: 19,
    title: "Bole Chudiyan",
    artist: "Udit Narayan, Alka Yagnik, Sonu Nigam, Amit Kumar",
    movie: "Kabhi Khushi Kabhie Gham",
    year: 2001,
    soundcloudUrl:
      "https://soundcloud.com/belisa19kuyay/bole-chudiyan-kabhi-khushi",
  },
  {
    id: 20,
    title: "Say Shava Shava",
    artist: "Amitabh Bachchan, Shah Rukh Khan, Alka Yagnik, Udit Narayan",
    movie: "Kabhi Khushi Kabhie Gham",
    year: 2001,
    soundcloudUrl:
      "https://soundcloud.com/zae-l-jarpull/film-kabhi-khushi-kabhie-gham-song-say-shava-shava",
  },
  {
    id: 21,
    title: "Dil Chahta Hai",
    artist: "Shankar Mahadevan",
    movie: "Dil Chahta Hai",
    year: 2001,
    soundcloudUrl: "https://soundcloud.com/sabbir-ul-haque/dil-chahta-hai",
  },
  {
    id: 22,
    title: "Koi Kahe",
    artist: "Shankar Mahadevan, Alka Yagnik, Shaan",
    movie: "Dil Chahta Hai",
    year: 2001,
    soundcloudUrl:
      "https://soundcloud.com/chethiyalahiru/koi-kahe-kehta-rahe-dil-chahta",
  },
  {
    id: 23,
    title: "Beedi",
    artist: "Sukhwinder Singh, Sunidhi Chauhan",
    movie: "Omkara",
    year: 2006,
    soundcloudUrl:
      "https://soundcloud.com/deeplick/beedi-jalaile-deeplick-remix",
  },
  {
    id: 24,
    title: "Crazy Kiya Re",
    artist: "Sunidhi Chauhan",
    movie: "Dhoom 2",
    year: 2006,
    soundcloudUrl:
      "https://soundcloud.com/mody-mohamed-naseh/crazy-kiya-re-0-dhoom-2",
  },
  {
    id: 25,
    title: "Dhoom Machale",
    artist: "Sunidhi Chauhan",
    movie: "Dhoom",
    year: 2004,
    soundcloudUrl:
      "https://soundcloud.com/mody-mohamed-naseh/dhoom-dhoom-machale-sunidhi-chauhan",
  },
  {
    id: 26,
    title: "Kajra Re",
    artist: "Alisha Chinai, Shankar Mahadevan, Javed Ali",
    movie: "Bunty Aur Babli",
    year: 2005,
    soundcloudUrl:
      "https://soundcloud.com/talha-sarwar-619049122/kajra-re-full-song-bunty-aur",
  },
  {
    id: 27,
    title: "Salaam Namaste",
    artist: "Kunal Ganjawala, Vasundhara Das",
    movie: "Salaam Namaste",
    year: 2005,
    soundcloudUrl: "https://soundcloud.com/mario-holly/salaam-namaste",
  },
  {
    id: 28,
    title: "Tere Naina",
    artist: "Shafqat Amanat Ali",
    movie: "My Name Is Khan",
    year: 2010,
    soundcloudUrl:
      "https://soundcloud.com/muhammad-amir-11/tere-naina-my-name-is-khan",
  },
  {
    id: 29,
    title: "Mauja Hi Mauja",
    artist: "Mika Singh",
    movie: "Jab We Met",
    year: 2007,
    soundcloudUrl:
      "https://soundcloud.com/mika-singh/mauja-hi-mauja-jab-we-met",
  },
  {
    id: 30,
    title: "Khuda Jaane",
    artist: "KK, Shilpa Rao",
    movie: "Bachna Ae Haseeno",
    year: 2008,
    soundcloudUrl:
      "https://soundcloud.com/the-scientist-458037040/khuda-jaane-full-song-bachna",
  },
  {
    id: 31,
    title: "Tujh Mein Rab Dikhta Hai",
    artist: "Roop Kumar Rathod",
    movie: "Rab Ne Bana Di Jodi",
    year: 2008,
    soundcloudUrl: "https://soundcloud.com/aankfm/tujh-mein-rab-dikhta-hai-rab",
  },
  {
    id: 32,
    title: "Channa Mereya",
    artist: "Arijit Singh",
    movie: "Ae Dil Hai Mushkil",
    year: 2016,
    soundcloudUrl:
      "https://soundcloud.com/reverbclouds/channa-mereya-reverb-slowed",
  },
  {
    id: 33,
    title: "Tere Bina",
    artist: "A. R. Rahman, Murtuza Khan, Qadir Khan, Chinmayi",
    movie: "Guru",
    year: 2007,
    soundcloudUrl: "https://soundcloud.com/mufeed-kk/a-r-rahman-tere-bina-best",
  },
  {
    id: 34,
    title: "Kabhi Alvida Naa Kehna",
    artist: "Alka Yagnik, Shaan",
    movie: "Kabhi Alvida Naa Kehna",
    year: 2006,
    soundcloudUrl:
      "https://soundcloud.com/user-521675956/mitwa-from-kabhi-alvida-naa-kehna",
  },
  {
    id: 35,
    title: "Mitwa",
    artist: "Shankar Mahadevan, Shafqat Amanat Ali",
    movie: "Kabhi Alvida Naa Kehna",
    year: 2006,
    soundcloudUrl:
      "https://soundcloud.com/bilal-ahmad-148/mitwa-kabhi-alvida-naa-kehna",
  },
  {
    id: 36,
    title: "Aankhon Mein Tera Hi Chehra",
    artist: "Alka Yagnik, Kumar Sanu",
    movie: "Yaarana",
    year: 1995,
    soundcloudUrl:
      "https://soundcloud.com/user-413312248/aankhon_mein_tera_hi_chehra",
  },
  {
    id: 37,
    title: "Tera Hi Bas Hona Chaahoon",
    artist: "Shaan, Shreya Ghoshal",
    movie: "Aashayein",
    year: 2010,
    soundcloudUrl: "https://soundcloud.com/kaleem-3/tera-hi-bas-hona-chaahoon",
  },
  {
    id: 38,
    title: "Pehli Nazar Mein",
    artist: "Atif Aslam",
    movie: "Race",
    year: 2008,
    soundcloudUrl:
      "https://soundcloud.com/user-933468704/pehli-nazar-mein-race-i-akshaye-khanna-bipasha-basu-atif-aslam",
  },
  {
    id: 39,
    title: "Zara Sa",
    artist: "KK",
    movie: "Jannat",
    year: 2008,
    soundcloudUrl:
      "https://soundcloud.com/assassin-rayyan/zara-sa-full-audio-jannat",
  },
  {
    id: 40,
    title: "Teri Ore",
    artist: "Rahat Fateh Ali Khan, Shreya Ghoshal",
    movie: "Singh Is Kinng",
    year: 2008,
    soundcloudUrl: "https://soundcloud.com/zain-s-butt/singh-is-kinng-hd-mp4",
  },
  {
    id: 41,
    title: "Desi Girl",
    artist: "Vishal Dadlani, Sunidhi Chauhan, Shankar Mahadevan",
    movie: "Dostana",
    year: 2008,
    soundcloudUrl:
      "https://soundcloud.com/palden-choden/desi-girl-dostana-720p-hd-song",
  },
  {
    id: 42,
    title: "Ajab Si",
    artist: "KK",
    movie: "Om Shanti Om",
    year: 2007,
    soundcloudUrl:
      "https://soundcloud.com/saptarishi-chatterjee/ajab-si-om-shanti-om",
  },
  {
    id: 43,
    title: "Main Agar Kahoon",
    artist: "Sonu Nigam, Shreya Ghoshal",
    movie: "Om Shanti Om",
    year: 2007,
    soundcloudUrl:
      "https://soundcloud.com/musiq-maniak/mein-agar-kahoon-om-shanti-om",
  },
  {
    id: 44,
    title: "Jab Se Tere Naina",
    artist: "Shekhar Ravjiani",
    movie: "Saawariya",
    year: 2007,
    soundcloudUrl:
      "https://soundcloud.com/richa-srivastava-7/jab-se-tere-naina",
  },
  {
    id: 45,
    title: "Rock On!!",
    artist: "Farhan Akhtar, Raman Mahadevan, Suraj Jagan",
    movie: "Rock On!!",
    year: 2008,
    soundcloudUrl:
      "https://soundcloud.com/saqib-mahay/pichle-saat-dino-mein-rock-on",
  },
  {
    id: 46,
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    movie: "Aashiqui 2",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/arijitsinghmusic/tum-hi-ho-from-aashiqui-2",
  },
  {
    id: 47,
    title: "Sunn Raha Hai",
    artist: "Ankit Tiwari",
    movie: "Aashiqui 2",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/nandhan/sunn-raha-hai-shreya-ghoshal",
  },
  {
    id: 48,
    title: "Chahun Main Ya Naa",
    artist: "Arijit Singh, Palak Muchhal",
    movie: "Aashiqui 2",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/khalidshahzad/chahun-main-ya-naa-aashiqui-2",
  },
  {
    id: 49,
    title: "Badtameez Dil",
    artist: "Benny Dayal, Shefali Alvares",
    movie: "Yeh Jawaani Hai Deewani",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/hassan-oubouhia/badtameez-dil-yeh-jawaani-hai-deewani-ranbir-kapoor",
  },
  {
    id: 50,
    title: "Balam Pichkari",
    artist: "Vishal Dadlani, Shalmali Kholgade",
    movie: "Yeh Jawaani Hai Deewani",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/songsjunction/balam-pichkari-full-song-yeh",
  },
  {
    id: 51,
    title: "Kabira",
    artist: "Tochi Raina, Rekha Bhardwaj",
    movie: "Yeh Jawaani Hai Deewani",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/roe-sunain/kabira-full-song-yeh-jawaani",
  },
  {
    id: 52,
    title: "Dilliwaali Girlfriend",
    artist: "Arijit Singh, Sunidhi Chauhan",
    movie: "Yeh Jawaani Hai Deewani",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/pushpinder-singh-4/dilli-waali-girlfriend-yeh",
  },
  {
    id: 53,
    title: "Ghagra",
    artist: "Vishal Dadlani, Rekha Bhardwaj",
    movie: "Yeh Jawaani Hai Deewani",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/user-547692954/kabira-lofi-mix-yeh-jawaani-hai-deewani-kaisi-teri-khudgarzi-xenpie-flip",
  },
  {
    id: 54,
    title: "Kamli",
    artist: "Sunidhi Chauhan, Shreya Ghoshal, Richa Sharma",
    movie: "Dhoom 3",
    year: 2013,
    soundcloudUrl: "https://soundcloud.com/7assan-sayed/kamli-dhoom3",
  },
  {
    id: 55,
    title: "Malang",
    artist: "Shilpa Rao, Siddharth Mahadevan",
    movie: "Dhoom 3",
    year: 2013,
    soundcloudUrl: "https://soundcloud.com/halaashraf21/malang-dhoom3",
  },
  {
    id: 56,
    title: "Lungi Dance",
    artist: "Yo Yo Honey Singh, Manj Musik",
    movie: "Chennai Express",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/anas_malik1992/lungi-dance-chennai-express",
  },
  {
    id: 57,
    title: "Titli",
    artist: "Chinmayi Sripaada, Gopi Sunder",
    movie: "Chennai Express",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/prinkz-scarletbutterfly/titli-chennai-express",
  },
  {
    id: 58,
    title: "Nashe Si Chadh Gayi",
    artist: "Arijit Singh",
    movie: "Befikre",
    year: 2016,
    soundcloudUrl: "https://soundcloud.com/hsenslaylist/nashe-si-chadh-gayi",
  },
  {
    id: 59,
    title: "Ude Dil Befikre",
    artist: "Benny Dayal",
    movie: "Befikre",
    year: 2016,
    soundcloudUrl:
      "https://soundcloud.com/nehal-hossam/ude-dil-befikre-full-song-befikre-ranveer-singh-vaani-kapoor-benny-dayal",
  },
  {
    id: 60,
    title: "Gerua",
    artist: "Arijit Singh, Antara Mitra",
    movie: "Dilwale",
    year: 2015,
    soundcloudUrl: "https://soundcloud.com/o3pyxjueikwb/gerua-dilwale",
  },
  {
    id: 61,
    title: "Janam Janam",
    artist: "Arijit Singh, Antara Mitra",
    movie: "Dilwale",
    year: 2015,
    soundcloudUrl: "https://soundcloud.com/user-110150556/janam-janam-dilwale",
  },
  {
    id: 62,
    title: "Baby Ko Bass Pasand Hai",
    artist: "Vishal Dadlani, Shalmali Kholgade, Badshah",
    movie: "Sultan",
    year: 2016,
    soundcloudUrl:
      "https://soundcloud.com/user-947883837/baby-ko-bass-pasand-hai-salman-khan-anushka-sharma",
  },
  {
    id: 63,
    title: "Jag Ghoomeya",
    artist: "Rahat Fateh Ali Khan",
    movie: "Sultan",
    year: 2016,
    soundcloudUrl:
      "https://soundcloud.com/waqar-younis-919490606/jag-ghoomeya-full-song-sultan-salman-khan-anushka-sharma-rahat-fateh-ali-khan",
  },
  {
    id: 64,
    title: "Bulleya",
    artist: "Amit Mishra, Shilpa Rao",
    movie: "Ae Dil Hai Mushkil",
    year: 2016,
    soundcloudUrl:
      "https://soundcloud.com/shrihari-naik-29315220/bulleyaamit-mishra-ae-dil-hai-mushkil-cover",
  },
  {
    id: 65,
    title: "Ae Dil Hai Mushkil",
    artist: "Arijit Singh",
    movie: "Ae Dil Hai Mushkil",
    year: 2016,
    soundcloudUrl:
      "https://soundcloud.com/ron-khondaker/ae-dil-hai-mushkil-jukebox",
  },
  {
    id: 66,
    title: "Galliyan",
    artist: "Ankit Tiwari",
    movie: "Ek Villain",
    year: 2014,
    soundcloudUrl:
      "https://soundcloud.com/latest-bollywood-songs927/galliyan-returns-ankit-tiwari-ek-villain-returns",
  },
  {
    id: 67,
    title: "Banjaara",
    artist: "Mohammed Irfan, Siddharth Basrur",
    movie: "Ek Villain",
    year: 2014,
    soundcloudUrl:
      "https://soundcloud.com/abhishek-chaurasiya-325892003/banjaara-ek-villain-slowed",
  },
  {
    id: 68,
    title: "Gulabi",
    artist: "Vishal Dadlani, Anusha Mani",
    movie: "Shuddh Desi Romance",
    year: 2013,
    soundcloudUrl:
      "https://soundcloud.com/guldadkhan-swl/gulabi-shaam-gulabi-sehar",
  },
  {
    id: 69,
    title: "Sooraj Dooba Hain",
    artist: "Arijit Singh, Aditi Singh Sharma, Amaal Mallik",
    movie: "Roy",
    year: 2015,
    soundcloudUrl:
      "https://soundcloud.com/zehrajabeenkhan/roy-matlabi-song-sooraj-dooba-hain-ranbir-kapoor",
  },
  {
    id: 70,
    title: "Prem Ratan Dhan Payo",
    artist: "Palak Muchhal, Aman Trikha",
    movie: "Prem Ratan Dhan Payo",
    year: 2015,
    soundcloudUrl:
      "https://soundcloud.com/huma-sarwar/prem-ratan-dhan-payo-full-song-audio-prem-ratan-dhan-payo-salman-khan-sonam-kapoor",
  },
  {
    id: 71,
    title: "Sanam Re",
    artist: "Arijit Singh, Mithoon",
    movie: "Sanam Re",
    year: 2016,
    soundcloudUrl: "https://soundcloud.com/zainu-kunjur/sanam-re",
  },
  {
    id: 72,
    title: "Dil Diyan Gallan",
    artist: "Atif Aslam",
    movie: "Tiger Zinda Hai",
    year: 2017,
    soundcloudUrl:
      "https://soundcloud.com/aadilivemusic/dil-diyan-gallan-by-atif-1",
  },
  {
    id: 73,
    title: "Swag Se Swagat",
    artist: "Vishal Dadlani, Neha Bhasin",
    movie: "Tiger Zinda Hai",
    year: 2017,
    soundcloudUrl:
      "https://soundcloud.com/user-541938727/swag-se-swagat-tiger-zinda-hai-offical-mp3-2017-song",
  },
  {
    id: 74,
    title: "Mere Rashke Qamar",
    artist: "Rahat Fateh Ali Khan",
    movie: "Baadshaho",
    year: 2017,
    soundcloudUrl:
      "https://soundcloud.com/maxistic/mere-rashke-qamar-baadshaho",
  },
  {
    id: 75,
    title: "Hawayein",
    artist: "Arijit Singh",
    movie: "Jab Harry Met Sejal",
    year: 2017,
    soundcloudUrl:
      "https://soundcloud.com/user-920294131/hawayein-jab-harry-met-sejal-shahrukh-khan-prita",
  },
  {
    id: 76,
    title: "Kesariya",
    artist: "Arijit Singh",
    movie: "Brahmastra",
    year: 2022,
    soundcloudUrl:
      "https://soundcloud.com/kshitij-kale-923854404/kesariya-brahmastra-1",
  },
  {
    id: 77,
    title: "Deva Deva",
    artist: "Arijit Singh, Jonita Gandhi",
    movie: "Brahmastra",
    year: 2022,
    soundcloudUrl:
      "https://soundcloud.com/djourwal/deva-deva-remix-dj-jourwal-ft-arijit-singh-brahmastra",
  },
  {
    id: 78,
    title: "Taare Ginn",
    artist: "Mohit Chauhan, Shreya Ghoshal",
    movie: "Dil Bechara",
    year: 2020,
    soundcloudUrl:
      "https://soundcloud.com/subair-872798159/taare-ginn-dil-bechara-sushant",
  },
  {
    id: 79,
    title: "Khulke Jeene Ka",
    artist: "Arijit Singh, Shashaa Tirupati",
    movie: "Dil Bechara",
    year: 2020,
    soundcloudUrl:
      "https://soundcloud.com/8d-theme-songs/8d-audio-khulke-jeene-ka-dil-bechara-sushant-singh-rajput-sanjana-arijit-singh-ar-rahman",
  },
  {
    id: 80,
    title: "Raataan Lambiyan",
    artist: "Jubin Nautiyal, Asees Kaur",
    movie: "Shershaah",
    year: 2021,
    soundcloudUrl:
      "https://soundcloud.com/tanishk-bagchi/raataan-lambiyan-from",
  },
  {
    id: 81,
    title: "Ranjha",
    artist: "Jasleen Royal, B Praak",
    movie: "Shershaah",
    year: 2021,
    soundcloudUrl: "https://soundcloud.com/faique-memon-946798958/ranjha-full",
  },
  {
    id: 82,
    title: "Chaleya",
    artist: "Arijit Singh, Shilpa Rao",
    movie: "Jawan",
    year: 2023,
    soundcloudUrl:
      "https://soundcloud.com/syed-m-hassaan-productions/chaleya-jawan",
  },
  {
    id: 83,
    title: "Not Ramaiya Vastavaiya",
    artist: "Anirudh Ravichander, Vishal Dadlani",
    movie: "Jawan",
    year: 2023,
    soundcloudUrl:
      "https://soundcloud.com/avyay-rao-499284830/ramaiya-vastavaiya",
  },
  {
    id: 84,
    title: "Apna Bana Le",
    artist: "Arijit Singh, Sachin-Jigar",
    movie: "Bhediya",
    year: 2022,
    soundcloudUrl:
      "https://soundcloud.com/tayyaba-tariq-5/onlymp3-to-reply-to-apna-bana",
  },
  {
    id: 85,
    title: "Ghungroo",
    artist: "Arijit Singh, Shilpa Rao",
    movie: "War",
    year: 2019,
    soundcloudUrl:
      "https://soundcloud.com/hurairah-official/ghungroo-song-from-movie-war",
  },
  {
    id: 86,
    title: "Jai Jai Shivshankar",
    artist: "Vishal Dadlani, Benny Dayal",
    movie: "War",
    year: 2019,
    soundcloudUrl: "https://soundcloud.com/joygain93/jai-jai-shivshankar-war",
  },
  {
    id: 87,
    title: "Param Sundari",
    artist: "Shreya Ghoshal, A. R. Rahman",
    movie: "Mimi",
    year: 2021,
    soundcloudUrl:
      "https://soundcloud.com/sachin-jigar63419/pardesiya-from-param-sundari",
  },
  {
    id: 88,
    title: "Rihaayi De",
    artist: "Shreya Ghoshal, A. R. Rahman",
    movie: "Mimi",
    year: 2021,
    soundcloudUrl:
      "https://soundcloud.com/shruti-pundir/rihaayi-de-a-r-rahman-slowed",
  },
  {
    id: 89,
    title: "Manike",
    artist: "Yohani, Jubin Nautiyal, Tanishk Bagchi",
    movie: "Thank God",
    year: 2022,
    soundcloudUrl:
      "https://soundcloud.com/hassan-ali-62385340/manike-thank-god-yohani-jubin-nautiyal-surya-ragunnatha",
  },
  {
    id: 90,
    title: "Srivalli",
    artist: "Javed Ali",
    movie: "Pushpa",
    year: 2021,
    soundcloudUrl:
      "https://soundcloud.com/user-38173952/pushpa-srivalli-lyrical-hindi",
  },
  {
    id: 91,
    title: "Oo Antava",
    artist: "Indravathi Chauhan",
    movie: "Pushpa",
    year: 2021,
    soundcloudUrl:
      "https://soundcloud.com/indianow/oo-antavaoo-oo-antava-indravathi-chauhan-0fficial-mp3",
  },
  {
    id: 92,
    title: "Shayad",
    artist: "Arijit Singh",
    movie: "Love Aaj Kal",
    year: 2020,
    soundcloudUrl:
      "https://soundcloud.com/prinka-parm-90882925/shayad-love-aaj-kal-2-arijit-1",
  },
  {
    id: 93,
    title: "Mehrama",
    artist: "Darshan Raval, Antara Mitra",
    movie: "Love Aaj Kal",
    year: 2020,
    soundcloudUrl: "https://soundcloud.com/verticalremix/mehrama-love-aaj-kal",
  },
  {
    id: 94,
    title: "Nadiyon Paar",
    artist: "Sachin-Jigar, Rashmeet Kaur, Shamur",
    movie: "Roohi",
    year: 2021,
    soundcloudUrl:
      "https://soundcloud.com/user-747801938/nadiyon-paarroohi-djmax-remix",
  },
  {
    id: 95,
    title: "Besharam Rang",
    artist: "Shilpa Rao, Caralisa Monteiro, Vishal-Shekhar",
    movie: "Pathaan",
    year: 2023,
    soundcloudUrl:
      "https://soundcloud.com/user-152233676/besharam-rang-song-pathaan-shah-rukh-khan-deepika-padukone-vishal-sheykhar-shilpa-kumaar",
  },
  {
    id: 96,
    title: "Jhoome Jo Pathaan",
    artist: "Arijit Singh, Sukriti Kakar",
    movie: "Pathaan",
    year: 2023,
    soundcloudUrl:
      "https://soundcloud.com/mohsin-marri/jhoome-jo-pathaan-song-shah",
  },
  {
    id: 97,
    title: "Tera Ban Jaunga",
    artist: "Akhil Sachdeva, Tulsi Kumar",
    movie: "Kabir Singh",
    year: 2019,
    soundcloudUrl:
      "https://soundcloud.com/rocky-kashyap/tera-ban-jaunga-from-kabir",
  },
  {
    id: 98,
    title: "Tujhe Kitna Chahne Lage",
    artist: "Arijit Singh",
    movie: "Kabir Singh",
    year: 2019,
    soundcloudUrl:
      "https://soundcloud.com/jhg-graphics/tujhe-kitna-chahne-lage",
  },
  {
    id: 99,
    title: "Bekhayali",
    artist: "Sachet Tandon",
    movie: "Kabir Singh",
    year: 2019,
    soundcloudUrl: "https://soundcloud.com/sher-ayaz-marri-444261335/bekhayali",
  },
  {
    id: 100,
    title: "Saami Saami",
    artist: "Mounika Yadav, Sunidhi Chauhan",
    movie: "Pushpa",
    year: 2021,
    soundcloudUrl:
      "https://soundcloud.com/taseer-ahmad-114881611/saami-saami-pushpa-2022-mp3",
  },
];
