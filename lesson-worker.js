'use strict'
// The public host stores encrypted pieces. Only a locally unlocked session can read them.
const release = 'd9fc65ac4c1fbf13fa1df45d'
const files = {"/NOTICE.txt":["text/plain;charset=UTF-8",25583,true,[["f4d85d743119a643c3080335502c487248bf","utEpaDr8szvSclnV"]]],"/assets/index-BG2lHSfx.css":["text/css;charset=UTF-8",62712,true,[["56baeaa5a6bafa56c7c44bb478c0bf4fc24b","sG2OTlDqvRzZc1Bk"]]],"/assets/index-jNserjf2.js":["application/javascript;charset=UTF-8",310814,true,[["59edf4328501250dec75470a7eadd3a0ee52","GGjK1ipIA/UXdPIY"]]],"/assets/inference-CLkcRlbP.js":["application/javascript;charset=UTF-8",125762,true,[["82cd732e8aef0b537b9d97bc7428f87bc9be","M3qce3SkKW+6pTQk"]]],"/assets/three-D94pQrkb.js":["application/javascript;charset=UTF-8",490585,true,[["335ded115fb43873af2770b5dc900971c1cb","RZCaDH5iOVH5VhF3"]]],"/assets/xiaobang-CUCtjHFM.js":["application/javascript;charset=UTF-8",11622,true,[["caae132f773081a86d455a0419400f9e5277","GVgqi3HO8RtButg7"]]],"/authorization.docx":["application/vnd.openxmlformats-officedocument.wordprocessingml.document",41786,false,[["3db18cb8ca5c0cc1276ea3eb2bf7848383ce","W6mC+8p4cj6cE5HK"]]],"/brush.woff":["font/woff",38072,false,[["fe948dc59b040527cb72f8fe0569163484c2","zxclYAXn6OKi1nb+"]]],"/courts.png":["image/png",3311937,false,[["f7c0e1f9ae8565e51c5d2160fac40ede8cf9","NOy5sbPq9UqbCYhy"],["c29bc48eeac1637d95cb999615dfcab8be76","8Oy7rebl829sw71Z"]]],"/courtyard.png":["image/png",2973142,false,[["43b7b729771dd214572667e5b718499e6c88","pXFdet04Rq43jis8"],["3e700bbcf161fac109d34d36072c81ffc9cf","NeIUgYn/vBrulTMp"]]],"/emblem.svg":["image/svg+xml",1378,true,[["b0ecd8b70918c70e7cf77aa3f3b97f8078a6","Dgf8gVnas2T3h1jy"]]],"/icon-180.png":["image/png",15608,false,[["daeb03a3c93668f74438cbcb5a903cd594e3","H3ZIgJh1Y2Cwr/sA"]]],"/icon-192.png":["image/png",17241,false,[["ab0e107fd717f5410f56b34d12e6cf21380c","Q0N85fkWNBY8bqWQ"]]],"/icon-512.png":["image/png",48451,false,[["0d99c4f191f389966d99d36b08bbc03f1f24","vbCjNdDINgeeZe6Y"]]],"/icon-safe.png":["image/png",39443,false,[["285cee75b669070393267416690050733a97","j6ImfGJhnJxTvAE9"]]],"/practice-flow.mp4":["video/mp4",5408910,false,[["ffe685c73c97dafc4424311b221666ecec7e","9Dizgx/tpKrzF62d"],["bcfa752f9ca19efbb3b0af83f2fb02f55815","eWBpGE6I6Ta8RrAe"],["1d1205a76ee3d22d6c9888014818a105c258","WQFZAfSPLRezU+8w"]]],"/practice-join.mp4":["video/mp4",1884075,false,[["bf0486a2175c4c29057084130bf21f000ee9","BOLpp6SxNglzCTkA"]]],"/practice-swing.mp4":["video/mp4",1906570,false,[["bf7725c39e893ce390dc5301c8e107a184fe","WUfztfPcgTNYtRA2"]]],"/practice-touch.mp4":["video/mp4",2231423,false,[["d88784c48f6bdabde593c1028c6a46e69f6c","IwTVOyx7ONhAMYwl"],["b73d5c65b558b087306dab8882844596ace3","iNCrrx63UnVmliM1"]]],"/practice-weight.mp4":["video/mp4",2217728,false,[["04bef21a846baf7d3bc218b89c80cfa3ed6a","b4rHXwBcCGQvmUOt"],["4f4fd84aa965d69206f2efe2fce7305b5ad7","7+qhm2U3pvFeyzEo"]]],"/practice.mp4":["video/mp4",484775,false,[["8e5362ea38c09eae6cccf7cd2b4c5b3a390e","avXd3unBpqDkfY+j"]]],"/vision/cpu-runner.js":["application/javascript;charset=UTF-8",49089,true,[["08177736bca610b1801528fabab545fe7790","94FRNju6c4s1O3U2"]]],"/vision/lite.task":["application/octet-stream",5777746,true,[["a0d5c5b09264619a65aac52f3ace64028ec9","n42JvxSAo1GhHjzA"],["0b0690e70096b0dd4e602549d6f3c8eda23b","/pukx/Lr1OHOnqHP"],["fc53b182ffbd02d6eaf84638250320cdbf16","lhmcz+sfzcHpRLhb"]]],"/vision/litert_wasm_compat_internal.js":["application/javascript;charset=UTF-8",279036,true,[["f757f8c1b498946c50504d7d498978e21303","gTxM32gQl17lQf5u"]]],"/vision/litert_wasm_compat_internal.wasm":["application/wasm",10948854,true,[["b333c2dfd31cb7a875cb5ee678e476216f3d","NkrCd50rfWwi6R5u"],["155d7f8cee2975abebe89add2300752cd730","o2byGhBxfpD85UsS"]]],"/vision/runner.js":["application/javascript;charset=UTF-8",135931,true,[["0139865b2baa57e9e614101045d174dd5d92","qN9sq14CtVuS8RBE"]]],"/vision/vision_wasm_internal.js":["application/javascript;charset=UTF-8",204816,true,[["73606e64e6b6c2ac0236ab63c35b3ed17975","EHn8mnRGQp1glTLm"]]],"/vision/vision_wasm_internal.wasm":["application/wasm",11453626,true,[["ef962b80d85452c2dc0223afc3f4d5226547","WnPkmoTguJxeGtMX"],["b25c0d6877f24674862c5e49fb656ed27a12","RUNgwjbA4qgBaU8M"]]],"/vision/vision_wasm_nosimd_internal.js":["application/javascript;charset=UTF-8",204669,true,[["3204e6ea18bc9ecb9b536822b5b0b6383faf","3X5dZLeVMgd7KJEB"]]],"/vision/vision_wasm_nosimd_internal.wasm":["application/wasm",10647962,true,[["7e0aeed3a841a902549fa7b4a417b00aeba3","/XFsy8GZYWn7INdB"],["49241fbf5e298b462a157c4f16c6cedcbd0a","ngld5+tB/8uobMJg"]]],"/xiaobang/0-0.webp":["image/webp",19190,false,[["8ab2e05554adcc7c03e2b56738d7404a7fdb","yD2s8z4vMEdovvG7"]]],"/xiaobang/0-1.webp":["image/webp",17926,false,[["94dda7d7121cab6d8e727a28b11d01c7ca23","r3wzOTHl9wRcJr++"]]],"/xiaobang/0-2.webp":["image/webp",17562,false,[["b15da5cecdf142522b89ca9d892549fa90bb","FLnz9xG4Keq9D5V2"]]],"/xiaobang/0-3.webp":["image/webp",15538,false,[["599cda7e8c651cfad023fe02c97de046e49f","fmbBZiafc3+rWwlb"]]],"/xiaobang/0-4.webp":["image/webp",19238,false,[["390d9caf1ada81b02ed277fc919168560134","uRMNcplyftNiOz0X"]]],"/xiaobang/0-5.webp":["image/webp",19166,false,[["9a315e50ed1abcc32eb4fa7adbdad1e8eca9","tZzcHotMGC/9d33Z"]]],"/xiaobang/0-6.webp":["image/webp",15586,false,[["e634ad34ea4521e8337bb730962243acf56b","Db5+APxofja10r5a"]]],"/xiaobang/0-7.webp":["image/webp",17762,false,[["b1398a3c4e5c2da1d462a02ca4ca67cc4007","DkAg+Dx6hzxLQZkU"]]],"/xiaobang/1-0.webp":["image/webp",17182,false,[["1718199aa96fd3774d0069408820345e2677","i71TPsU6EPJGdMVL"]]],"/xiaobang/1-1.webp":["image/webp",17212,false,[["4ff02b2ea574f275959a63cd585ba8455e78","Rqouf/N0UsJRb4xV"]]],"/xiaobang/1-2.webp":["image/webp",15798,false,[["3c3289f05a4d3dda60e2865d5b2998cd170a","Q7rS9KZpTwsbAEc0"]]],"/xiaobang/1-3.webp":["image/webp",18150,false,[["bcacca98e8cc45ead138c53f0469e9ef6e41","o3DcV8kHSlXrdQke"]]],"/xiaobang/1-4.webp":["image/webp",17234,false,[["2be87d6ceffd17c6ca3ec336ae8572fac2db","PZ/GUGvK5yMuVdPA"]]],"/xiaobang/1-5.webp":["image/webp",17406,false,[["52aad5093cfddd4ba7dc078022c94859f4df","9AfpURnVLcw8fGi7"]]],"/xiaobang/1-6.webp":["image/webp",18614,false,[["7ba6b7ba07ed2b27dd9e65f8d1a8933dfb5a","MNH0Xw+IbLn4xhdU"]]],"/xiaobang/1-7.webp":["image/webp",17686,false,[["06eadbfb5186b3a9ccc09345dba2f332fed3","1J0pITxku9C2dz4R"]]],"/xiaobang/2-0.webp":["image/webp",19194,false,[["fdeb8b3a6299d51d39258193ee0dc231f9cd","4rH5K0ziUWTymEzn"]]],"/xiaobang/2-1.webp":["image/webp",19268,false,[["27fea74d0c155fc6937f62f03259e4a3dd7b","ySjGCAH6H1Ny8hD0"]]],"/xiaobang/2-2.webp":["image/webp",15284,false,[["2d0cb90261ceadf5d6d9aa34474e12cf56cc","UmbeuCs3RE4MI0Zu"]]],"/xiaobang/2-3.webp":["image/webp",15630,false,[["5c80a1234bfe3b84ac3161b15e8484c8758e","KB4oHgxnNBll64jb"]]],"/xiaobang/2-4.webp":["image/webp",19202,false,[["936a1da75577432244a6db4327e06f06871f","9TnONvLAE871GofS"]]],"/xiaobang/2-5.webp":["image/webp",17756,false,[["9bbc05aa043377d4ef18e2da17174d72d21d","4s0sZUyVTHHhwCzd"]]],"/xiaobang/2-6.webp":["image/webp",15456,false,[["bc3c6040b903c687917478c376cc18868ba9","h3R8qvMa07CwrXc9"]]],"/xiaobang/2-7.webp":["image/webp",17576,false,[["62426ef738f8923b9d2022d130adeff08b9b","eZnYm8BUtWcfAFai"]]],"/xiaobang/3-0.webp":["image/webp",17342,false,[["f3321247c63b80a667aeb27b22b14e360203","n+GvQjyG0Sn2YsGs"]]],"/xiaobang/3-1.webp":["image/webp",17196,false,[["2ad2a1cd3b6ad2c1574790084290a5791ed9","UhG3Ih//C9Jka7Hs"]]],"/xiaobang/3-2.webp":["image/webp",17756,false,[["cf24d7c5d144185c7b8cbea4e3d5faae6ee3","A9IQgYDIwwYxe2aF"]]],"/xiaobang/3-3.webp":["image/webp",15676,false,[["87cee7c50bab9150c43737fe0741d48e7d1b","tZl231E5pyh/PWHs"]]],"/xiaobang/3-4.webp":["image/webp",17106,false,[["6466c77c5671f365fbed504e032a7ae4cc55","5b5lC8h0gcSCV9Rq"]]],"/xiaobang/3-5.webp":["image/webp",17182,false,[["87ce3d5b0e7d0225ae383f3bff6d86fff321","8KTCcrb7kRzrBzRD"]]],"/xiaobang/3-6.webp":["image/webp",17778,false,[["e6647cdfe6555edfa832eb67bd9f08483b2d","dpXaqeuXPFjlIIrL"]]],"/xiaobang/3-7.webp":["image/webp",19008,false,[["91c35362d2f333070922a5bb988a509fd06a","Gr0xMdwHXT5fHfV/"]]],"/xiaobang/4-0.webp":["image/webp",17208,false,[["4f86a2077147bbc31651d1904f48ca0eb742","OU1sOCtI9cKf00t0"]]],"/xiaobang/4-1.webp":["image/webp",18176,false,[["c07092d82b2e5b4d994d0eb2a979f8a068b6","nGKi6XahSLElcs69"]]],"/xiaobang/4-2.webp":["image/webp",17774,false,[["fb8144ddb7d3787f069439b74942753f0455","yBYxoSr1OVjAYvQ5"]]],"/xiaobang/4-3.webp":["image/webp",19364,false,[["4d206e9c4476196c3795696238e1fd8e2427","y6A099f95CZ2HFhw"]]],"/xiaobang/4-4.webp":["image/webp",16960,false,[["80c6126004a1945b4756ee3405c5d2a4bb1d","h3RTIDjMrRJqVh6H"]]],"/xiaobang/4-5.webp":["image/webp",18358,false,[["50e68364a5c9ad63dc34d1a75438abeb74ad","EyXSzo/H0MizBFOJ"]]],"/xiaobang/4-6.webp":["image/webp",15584,false,[["a5242ba1f0b37bf7d0b522059f12b2869b3f","MsdbjvbSdvwRAfZA"]]],"/xiaobang/4-7.webp":["image/webp",19198,false,[["f2114c46fb570e791f102286efecc257f1f8","Qf8FytMGSzyrAb/v"]]],"/xiaobang/atlas/0-0.webp":["image/webp",353616,false,[["8e323eec6a8e5b066ba98bc8d8819cbb802d","71GpU/cPm4AQbWkf"]]],"/xiaobang/atlas/0-1.webp":["image/webp",336000,false,[["c3b46cdfadbf3977e654d8df720459966ea6","OD9Qsut6iSIk99ZY"]]],"/xiaobang/atlas/0-2.webp":["image/webp",316114,false,[["33b1285c0a89a4225957d16c0cf551b0af8a","iXvANgVfGcDFY6BQ"]]],"/xiaobang/atlas/0-3.webp":["image/webp",327936,false,[["1b51768e051d48e98153b96f03f8ee0a0cb8","L2PswLPYf7M3xxlm"]]],"/xiaobang/atlas/0-4.webp":["image/webp",358130,false,[["60099901d96410c01c97a946074040a5206c","TC/CKZna4RxWf+n+"]]],"/xiaobang/atlas/0-5.webp":["image/webp",336978,false,[["630bbeb2101dc742856f7d9281081fe70672","KebdBFJAKtiGjFna"]]],"/xiaobang/atlas/0-6.webp":["image/webp",312706,false,[["832de782484477b41785eab41bc4013ee195","TGwv/xX4/zLPGfrJ"]]],"/xiaobang/atlas/0-7.webp":["image/webp",348270,false,[["d0019b2dcfa18d2c871541de30caf2ce3888","Q8n63zAlqAFhwU1U"]]],"/xiaobang/atlas/1-0.webp":["image/webp",329364,false,[["b2ea5962e9939c055114aeac38504437c490","Lp792QJNPmKfMKid"]]],"/xiaobang/atlas/1-1.webp":["image/webp",319608,false,[["40c3630c875a36448281e0468d3312e19b97","PQerV8XJCI1OArA1"]]],"/xiaobang/atlas/1-2.webp":["image/webp",311444,false,[["a6b5b032ecd990ddbccd4cae7d53960e34a0","sLB5UivRVyxbvUZq"]]],"/xiaobang/atlas/1-3.webp":["image/webp",336826,false,[["72d41613bcac64d703780ac581140b9c9c73","R58SbjhWUdM5PbbZ"]]],"/xiaobang/atlas/1-4.webp":["image/webp",328648,false,[["2ebc16e3efd6fe613a7fc153f151b6cd4873","hJTl0Nuqf8jiAkKt"]]],"/xiaobang/atlas/1-5.webp":["image/webp",345232,false,[["42c511d219bcd13e80802355d2eaf30e52a0","5uY+CbUHb8yPMejB"]]],"/xiaobang/atlas/1-6.webp":["image/webp",352866,false,[["521ac3ac3b68c3b5755e909ad3e25f35c598","Y1C5C+g5AUrl1cEo"]]],"/xiaobang/atlas/1-7.webp":["image/webp",334324,false,[["17ea09be89b1de819e15fa7beb20e8de186f","iObsPwriQjMXrNJ+"]]],"/xiaobang/atlas/2-0.webp":["image/webp",358800,false,[["084e54b7f73de592a83530e2ab6695f69067","YrsWrhnycWZnZ/Cy"]]],"/xiaobang/atlas/2-1.webp":["image/webp",332400,false,[["f17456e8be9174e75cd2475c07f2b86e4e77","73PHrW5Bf4Z3yrhW"]]],"/xiaobang/atlas/2-2.webp":["image/webp",289728,false,[["b7476c36793577e87eadad1554fa7f3df1f8","rKRBPJCWasCgrBvx"]]],"/xiaobang/atlas/2-3.webp":["image/webp",331952,false,[["cc749882d529bff6274d8bc33d5a9ebd9774","0Xpk/KI88MduLWpR"]]],"/xiaobang/atlas/2-4.webp":["image/webp",352184,false,[["5ac5173b6cc9e2386bb27206f175485f0683","G0ToudllfmjVQOUZ"]]],"/xiaobang/atlas/2-5.webp":["image/webp",313156,false,[["5f444ad0d359f3f57a681f5b0af96d468d79","gdBXxhLm9V5E0iVj"]]],"/xiaobang/atlas/2-6.webp":["image/webp",307186,false,[["6bb70fab1f68697816c114a701fb4fe77ddc","2PDrR2qJSLRI62zM"]]],"/xiaobang/atlas/2-7.webp":["image/webp",352196,false,[["d7c31adb99b3895f98bced11aca88a7c73d3","psvtaZDZyDhyikPM"]]],"/xiaobang/atlas/3-0.webp":["image/webp",328830,false,[["5386d33ed7aedd383aaf554626f4b77b6737","4CsyyjliXm5vfQXR"]]],"/xiaobang/atlas/3-1.webp":["image/webp",332908,false,[["9455c26ee07bdd45a6b1f741d5a291be0fef","MT5aOsuSusyT+6pI"]]],"/xiaobang/atlas/3-2.webp":["image/webp",319636,false,[["f1ecd51ba10cf4fd517acc45602bc67736b3","46FtoLYRrmHrO9hA"]]],"/xiaobang/atlas/3-3.webp":["image/webp",315594,false,[["1f6964fc06b1a498da6def34d5b96e1fd0bc","IawnhkTlYCz8YHzY"]]],"/xiaobang/atlas/3-4.webp":["image/webp",330736,false,[["1e57ebc95748f5dfc66f1f05fa41ff7bcb97","EZKiqBoAIoBhQ9Sb"]]],"/xiaobang/atlas/3-5.webp":["image/webp",334456,false,[["e1c1902fdd22f614f1c459116372ae17722e","/2M88OLwqKkFZWje"]]],"/xiaobang/atlas/3-6.webp":["image/webp",349392,false,[["d2957f3dd1dae7724d0ed1375f026e0be248","4Gv8W3tNhg96blZv"]]],"/xiaobang/atlas/3-7.webp":["image/webp",349244,false,[["089291d52b3eb4510e5fd7ef918686153775","VJMU9aedG/Im545s"]]],"/xiaobang/atlas/4-0.webp":["image/webp",339836,false,[["acc9f9c3205553b5c81b7caab0f5d045a7c3","vA2tojc27RiCwhJM"]]],"/xiaobang/atlas/4-1.webp":["image/webp",348476,false,[["8a3bb910db2deb542d77d7e5cf7b1e079daa","9pyNYCF9xqR6FJAP"]]],"/xiaobang/atlas/4-2.webp":["image/webp",348078,false,[["fc43fb67222500f2417282f6fe76e05592bd","9pwAXEeYiBY4iG3/"]]],"/xiaobang/atlas/4-3.webp":["image/webp",345614,false,[["dc7d41cf6734facb6cf326956ba800fd95c6","N6PxAnaXkKDD36E1"]]],"/xiaobang/atlas/4-4.webp":["image/webp",338500,false,[["3dc6ed4e572b42ba22345af5840d9d056fc3","9ZDfoNsnJ5u9FJRR"]]],"/xiaobang/atlas/4-5.webp":["image/webp",332750,false,[["6663b0e88776113c69bd36eb94796d986315","dGjWSpRZkjYVvVZA"]]],"/xiaobang/atlas/4-6.webp":["image/webp",327398,false,[["8e62ef5fa1561c56b14ec9c403e31c7ba76d","lHtXG9owd1PizCUF"]]],"/xiaobang/atlas/4-7.webp":["image/webp",345540,false,[["c0721ea9787397f2ba6150dd330248ed0b31","Htf9AiDTzbMq7JLV"]]],"/xiaobang/atlas/5-0.webp":["image/webp",353616,false,[["d67b0144d3bb396448588b689e4abc675944","VRfVvaXkFXN3W+Sw"]]],"/xiaobang/atlas/5-1.webp":["image/webp",336000,false,[["39bd144feb55eef2c39f6fc0ae241adbacad","SkAmxplWdFWEfnKA"]]],"/xiaobang/atlas/5-10.webp":["image/webp",289608,false,[["ba37c847dbd305c0d8887c8c66e3ac012c29","fblQA0zfHJ16u+UE"]]],"/xiaobang/atlas/5-11.webp":["image/webp",316190,false,[["581b1ac8a850e5b7bac436dd4e627652f9f8","34xtRtb3shVM7z6t"]]],"/xiaobang/atlas/5-12.webp":["image/webp",329818,false,[["bc1e2eb22101b757d2f078295f030dcf95af","cIVSrVZ8ZnBTY5K1"]]],"/xiaobang/atlas/5-13.webp":["image/webp",330230,false,[["e056ce4871e0f0d27a71702e07946a564549","dAMpLbwDPbMV3aIx"]]],"/xiaobang/atlas/5-14.webp":["image/webp",330794,false,[["418858ec9809f345a64f802fca7ee21a26b3","rTxI8bobaOeSseQw"]]],"/xiaobang/atlas/5-15.webp":["image/webp",327770,false,[["4cd34ed0e8ef729b8096d3c3f49062168f67","UjqNDRXVZ4pMvgsE"]]],"/xiaobang/atlas/5-16.webp":["image/webp",340382,false,[["9c910287d9a07472b5a137b71b9846e2e5c9","DGNSC+AnLDjAhk3+"]]],"/xiaobang/atlas/5-17.webp":["image/webp",348824,false,[["2b36d0bb4eba77e3601760035e70cd0043e8","JiTczQ2BkVvPAXlK"]]],"/xiaobang/atlas/5-18.webp":["image/webp",345740,false,[["335eb0f4887a1e2fd9a55f4d80646106ab89","YlZH8PDHfZaONa+8"]]],"/xiaobang/atlas/5-19.webp":["image/webp",345010,false,[["d94741223e808abf0df1dcb743d34418d1e5","89vhqRxHC+AyQtGN"]]],"/xiaobang/atlas/5-2.webp":["image/webp",316114,false,[["6b44d56a1b647a983319e553bd276b2e827e","D2jpmhnwPZreJ+dL"]]],"/xiaobang/atlas/5-20.webp":["image/webp",338898,false,[["1cab439759a6b086df566ad5126e618765ff","/0xhr1m99I2bkfFZ"]]],"/xiaobang/atlas/5-21.webp":["image/webp",330838,false,[["54d3ff1c29a122dfa354dbc6d00f1581d876","fUoT1b5Ct2atANpi"]]],"/xiaobang/atlas/5-22.webp":["image/webp",329404,false,[["263d868defa691c4141f28347986e348b8ca","jRh6FVx3tDHGFRcY"]]],"/xiaobang/atlas/5-23.webp":["image/webp",359676,false,[["ea477c99d506df53ce49bced3617c9b2103d","99czFHEWqiJn5Cs0"]]],"/xiaobang/atlas/5-3.webp":["image/webp",313922,false,[["adeb44d1bc9a20442dbf7d75f92d13d5e720","E7qF+hwfiStSFscW"]]],"/xiaobang/atlas/5-4.webp":["image/webp",329024,false,[["064055542d6e433f3c87c67574b636eca86f","IU4uYlPQ0vHqB1JP"]]],"/xiaobang/atlas/5-5.webp":["image/webp",334680,false,[["093c2bbd25e884f373dda854ce721db38d14","EHYcLipAte0dHDGB"]]],"/xiaobang/atlas/5-6.webp":["image/webp",330008,false,[["2d48736129da6817827e1d11c2d2cda9e1d5","QxDcBPJTsXi7+/xF"]]],"/xiaobang/atlas/5-7.webp":["image/webp",344252,false,[["adec6a6753927701c9d1b4902f9aa0c72b02","AXt2OHY/Sd93PWvk"]]],"/xiaobang/atlas/5-8.webp":["image/webp",359682,false,[["0bf1c91cbace445bbefc577bb164ec5bb18a","zXPvHSh4OiRXqBe/"]]],"/xiaobang/atlas/5-9.webp":["image/webp",332552,false,[["a583727d6760e1756aea4b395f7ec1c50a8e","xrXqQGoLCJFe7GNo"]]],"/xiaobang/cover0.webp":["image/webp",109752,false,[["5af83a2fd15b04b288ac0313da01b5937add","m9nvHMXKPog5yo4c"]]],"/xiaobang/cover1.webp":["image/webp",100148,false,[["6a514d8bd05140275eb20af52be50b00bf12","9UFXF1OS6AjclpT/"]]],"/xiaobang/cover2.webp":["image/webp",91078,false,[["b5a6e2feab7030d42b519b3fa03e24f30926","bpD/4+KnkWqZ6BbR"]]],"/xiaobang/cover3.webp":["image/webp",100912,false,[["e7657e3c73c3e562d7fee8cb9191c10ad13e","JcK2y2wuIsdmYZu1"]]],"/xiaobang/cover4.webp":["image/webp",100790,false,[["82a807e598047d7d790008437108488b6e89","JLG1ZEs8ed5mReW5"]]],"/xiaobang/cover5.webp":["image/webp",101352,false,[["d68fdd222f696f3a9df76be9fe0c43a7e4b6","N5n0+vddwEl2LdnM"]]],"/xiaobang/lion-beats.webp":["image/webp",220710,false,[["5ec1308a29bed1fb2d89c383bad5ad64eb2b","W7woZ6b+PCbeNw1+"]]],"/xiaobang/lion.webp":["image/webp",104080,false,[["d7b5e79a6d07d7473eb5d2dad0119d8a3f1c","fTthSCjaz7JpNnwb"]]]}
const proof = {"iv":"mvyqeOHpOgYeQ96Q","ct":"jzzd8nUJVG0tVegZB/YuLyr1zVS6IDzfABaRsDcHFDQ="}
const utf8 = txt => new TextEncoder().encode(txt)
const from64 = txt => Uint8Array.from(atob(txt), c=>c.charCodeAt(0))
const lifetime = 4 * 60 * 60 * 1000
const pending = new Map()
const memory = new Map()
let occupied = 0
let opened
const openStorage = () => opened ||= new Promise((resolve,reject)=>{
 const req = indexedDB.open('yingge-studio.1.trial.local',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('active')
 req.onblocked=req.onerror=()=>reject(new Error('Store'))
 req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();opened=null};resolve(db)}
})
async function store(verb,grant){
 const db=await openStorage()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['active'],verb==='load'?'readonly':'readwrite')
  const obj=tx.objectStore('active')
  const op=verb==='load'?obj.get('grant'):verb==='set'?obj.put(grant,'grant'):obj.delete('grant')
  tx.onerror=tx.onabort=()=>reject(new Error('Storage'))
  tx.oncomplete=()=>resolve(op.result)
 })
}
function clearMemory(){memory.clear();pending.clear();occupied=0}
async function current(){
 const row=await store('load')
 if(!row)return null
 const now=Date.now()
 if(row.release!==release||!row.key||row.exp<=now||row.exp>now+lifetime){
  clearMemory()
  if(row.release===release)await store('clear')
  return null
 }
 return row
}
async function establish(key){
 if(!key||key.extractable||key.algorithm?.name!=='AES-GCM')throw Error('Key')
 await crypto.subtle.decrypt({name:'AES-GCM',iv:from64(proof.iv),additionalData:utf8(release+'|test')},key,from64(proof.ct))
 const row={key,view:crypto.randomUUID(),release,exp:Date.now()+lifetime}
 clearMemory();await store('set',row)
 return row
}
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('message',e=>{
 const port=e.ports[0]
 if(!port||e.data?.type!=='start-trial'||e.origin!==self.location.origin)return
 e.waitUntil((async()=>{
  if(e.data.release!==release){port.postMessage('update');return}
  try{await establish(e.data.key);port.postMessage('ready')}catch{port.postMessage('storage')}
 })())
})
const lockedHeaders={'Cache-Control':'private,no-store','X-Content-Type-Options':'nosniff','Cross-Origin-Resource-Policy':'same-origin','X-Robots-Tag':'noindex, noarchive','Referrer-Policy':'no-referrer'}
const reply=(status,body=null,headers={})=>new Response(body,{status,headers:{...lockedHeaders,...headers}})
async function retrieve(path,row){
 const [type,bytes,gzip,refs] = files[path]
 const pieces=await Promise.all(refs.map(async([id,iv],i)=>{
  for(let attempt=0;attempt<2;attempt++){
   try{
    const res=await fetch('/yingge-studio/data/'+id+'.bin',{credentials:'omit',cache:attempt?'reload':'default',redirect:'error',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(40000)})
    if(res.status!==200)throw Error('Offline')
    const bytes=await res.arrayBuffer()
    return await crypto.subtle.decrypt({name:'AES-GCM',iv:from64(iv),additionalData:utf8(release+'|'+path+'|'+i)},row.key,bytes)
   }catch(e){if(attempt)throw e}
  }
 }))
 let blob=new Blob(pieces,{type})
 if(gzip)blob=new Blob([await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()],{type})
 if(blob.size!==bytes)throw Error('Length mismatch')
 return blob
}
async function read(path,row){
 const k=row.view+path
 let saved=memory.get(k)
 if(saved){memory.delete(k);memory.set(k,saved);return saved}
 if(pending.has(k))return pending.get(k)
 const work=(async()=>{
  const blob=await retrieve(path,row)
  if((await current())?.view!==row.view)throw Error('Expired')
  // A small in-memory LRU avoids repeated decryption for video ranges. Nothing decrypted is cached on disk.
  if(blob.size<=7*1024*1024){
   while(occupied+blob.size>22*1024*1024&&memory.size){
    const oldest=memory.keys().next().value
    occupied-=memory.get(oldest).size
    memory.delete(oldest)
   }
   memory.set(k,blob)
   occupied+=blob.size
  }
  return blob
 })()
 pending.set(k,work)
 try{return await work}finally{pending.delete(k)}
}
function bytesFor(h,n){
 const match=h.match(/^bytes=(\d*)-(\d*)$/)
 if(!match||(!match[1]&&!match[2]))return null
 const lo=match[1]?Number(match[1]):Math.max(0,n-Number(match[2]))
 const hi=match[1]&&match[2]?Math.min(n-1,Number(match[2])):n-1
 return Number.isSafeInteger(lo)&&Number.isSafeInteger(hi)&&lo>=0&&hi>=lo&&lo<n?[lo,hi]:null
}
async function deliver(req,path){
 try{
  if(path==='/_trial/logout'){
   if(req.method!=='POST'||req.headers.get('X-Trial')!=='1')return reply(403)
   clearMemory()
   await store('clear')
   return reply(204)
  }
  if(!['HEAD','GET'].includes(req.method))return reply(405)
  const row=await current()
  if(!row)return reply(401)
  const head=req.method==='HEAD'
  if(path==='/_trial/status')return reply(200,head?null:JSON.stringify({view:row.view,remaining:Math.max(0,row.exp-Date.now())}),{'Content-Type':'application/json'})
  const [type,bytes]=files[path]
  const rh=req.headers.get('Range'),range=rh?bytesFor(rh,bytes):[0,bytes-1]
  if(!range)return reply(416,null,{'Content-Range':'bytes */'+bytes})
  const [a,b]=range
  const headers={'Content-Type':type,'Accept-Ranges':'bytes','Content-Length':String(b-a+1)}
  if(rh)headers['Content-Range']='bytes '+a+'-'+b+'/'+bytes
  const raw=head?null:await read(path,row)
  if(!head&&Date.now()>=row.exp)return reply(401)
  return reply(rh?206:200,head?null:rh?raw.slice(a,b+1,type):raw,headers)
 }catch{return reply(503)}
}
self.addEventListener('fetch',evt=>{
 const u=new URL(evt.request.url)
 if(u.origin!==self.location.origin||!u.pathname.startsWith('/yingge-studio/'))return
 const path=u.pathname.slice(14)
 if(Object.hasOwn(files,path)||path==='/_trial/status'||path==='/_trial/logout'){
  evt.respondWith(deliver(evt.request,path))
 }
})
