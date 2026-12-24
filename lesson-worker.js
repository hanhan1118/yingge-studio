'use strict'
// The public host stores encrypted pieces. Only a locally unlocked session can read them.
const release = '488da50daef210819509ed23'
const files = {"/NOTICE.txt":["text/plain;charset=UTF-8",25603,true,[["181792ff3ca747d48431b07746487840dde8","a3Cpbhjb2A+GM9sk"]]],"/assets/index-Cdh453vT.css":["text/css;charset=UTF-8",63632,true,[["6c7b3c14b4458f4271cc5a8f1c5fbb4bd2c5","0J+9slXNd93F+Cmm"]]],"/assets/index-DrceBHmG.js":["application/javascript;charset=UTF-8",311862,true,[["5dc0c303eca94060044a368bf736e93a05d9","iM0/czUWpvvOKfFI"]]],"/assets/inference-CLkcRlbP.js":["application/javascript;charset=UTF-8",125762,true,[["d60a024ee4f35f260b36f55a944c29712f18","UU38+iVgVpQ1ojNY"]]],"/assets/three-D1vZ4x8K.js":["application/javascript;charset=UTF-8",490561,true,[["9bde387e1e24ab5985735ac4ca628595b102","8v6g18k9aEi1DqI2"]]],"/assets/xiaobang-D6brnu4i.js":["application/javascript;charset=UTF-8",16481,true,[["429fe404af242d2b0fb17cb88f96fbe92d78","Cx0e2sA7iCRkIK/K"]]],"/authorization.docx":["application/vnd.openxmlformats-officedocument.wordprocessingml.document",41786,false,[["7b26a473e1e4b511d2c9337b111c8b316f58","pS4x1HfuwY90PrCl"]]],"/brush.woff":["font/woff",38072,false,[["88c1728571e1651609535230f61a0e9a2464","ck/38orrh/JkHxt/"]]],"/courts.png":["image/png",3311937,false,[["dd6b613ea1a9e433426cee53a51c560842f0","B14f0/hmzbP5kQwy"],["07c51c5130f3cf172015d2107c8b5fd78146","CTN7gP0UtOoZ6ooz"]]],"/courtyard.png":["image/png",2973142,false,[["cf4d35ea8f585de0f89b7daac9b44cdb708e","hY4bCmeUuXUuJeZ+"],["f7c64e11f16dd4f4693b91bdc70f28d2e472","zZ+jFEzX5cLGnU7g"]]],"/emblem.svg":["image/svg+xml",1378,true,[["fd95a027668ee5a86cbc2732d565c2fa4b15","RfIMPPm9T91Pin6R"]]],"/icon-180.png":["image/png",15608,false,[["d47ae06221b3a4c00722c8823c6a5637e5c5","AzFgzuhJliHmMSq2"]]],"/icon-192.png":["image/png",17241,false,[["7be93d647b06fccbc446145432d4165edc12","bYqX5rM7J65TO7DT"]]],"/icon-512.png":["image/png",48451,false,[["8275c8e3a9b92034db184c4972fa076d8548","kYDcEJZX+xC3VDNJ"]]],"/icon-safe.png":["image/png",39443,false,[["d39063e77c2257e715df2250d40a45948074","Hnxdd15E4puLXhNu"]]],"/practice-flow.mp4":["video/mp4",5408910,false,[["6d268933b28461ac0befd6fe305425c5816d","Of58hkISw713GZyF"],["026e6188df9761880c2c7a93ced64e20e0ea","gsol3/GX8NVxfhUD"],["5e6214b33f95c59a418c06263b08152ffbff","W2l5F8CKXEJyKl66"]]],"/practice-join.mp4":["video/mp4",1884075,false,[["5a751077ed650331ea82c4deac26baaf0d04","q1e08O4KIu2NNjGk"]]],"/practice-swing.mp4":["video/mp4",1906570,false,[["1e46e8c34f9936e8afed7819f848ddd8e65e","i4I6oAovJvxMIost"]]],"/practice-touch.mp4":["video/mp4",2231423,false,[["546e91d21abeeb12a4750e8763004fc8c52d","epFvDrNVHl9cimrq"],["dca09a5e1c181114e93b77ab562f71779480","sySaCqBtwG67dkgj"]]],"/practice-weight.mp4":["video/mp4",2217728,false,[["59ef1ca15ae3d3eae3040c50e7135e366ff9","jTRrmxOwTnwDoRYZ"],["d738b4d841283027f0d5919f513796bb3952","u6I/u7CDu/GaDbfI"]]],"/practice.mp4":["video/mp4",484775,false,[["28259a70a77f91519225e47c820b73e98a4c","nPgyDVrr85YUr8ou"]]],"/vision/cpu-runner.js":["application/javascript;charset=UTF-8",49089,true,[["cc5b14a08f79ff3c701687df1dbb5778e250","rasMn2d+lpSOe7AI"]]],"/vision/lite.task":["application/octet-stream",5777746,true,[["6f88730bda206962ab985ab1bf0b75c509bf","S+mjbwLifdgu4vtH"],["c82f6aa8b74e15505b40a8bfbe177a62b2c7","H6g/bBD3QZwLrIif"],["2fe92da9c6b066e509b1dadd6b6e9e1af993","zdP9g4GlAm69b3D8"]]],"/vision/litert_wasm_compat_internal.js":["application/javascript;charset=UTF-8",279036,true,[["503fad0fffa4eed5a0a49121addabb410b21","hVGb6MLqv/rvOwG1"]]],"/vision/litert_wasm_compat_internal.wasm":["application/wasm",10948854,true,[["98f910aff0acc8c5b1f76153fe2ac3537990","+gl5I9eGJ90HsqQP"],["4b99cc6a5a8ae59625211b125b2364fef2bb","d9wiSz2XNBYt/myn"]]],"/vision/runner.js":["application/javascript;charset=UTF-8",135931,true,[["53a2cc4a2d1a5b019a4bdb6b0236c036b8c3","+76SNtvkTG0+Dqwt"]]],"/vision/vision_wasm_internal.js":["application/javascript;charset=UTF-8",204816,true,[["842bae0d8fdb5a834c829f6d0e95b7d002b8","Z2wtwwfhkoOg5nJ0"]]],"/vision/vision_wasm_internal.wasm":["application/wasm",11453626,true,[["d99d287b4778ea681fa9ea77e26ebb04f693","ohBak6RVwZEE1ql2"],["992b4e04e30e1360e5a468020a12e7ec0887","ao9BvyBqvPPM4Hmx"]]],"/vision/vision_wasm_nosimd_internal.js":["application/javascript;charset=UTF-8",204669,true,[["bae1a5671921d402bbe12a8eba70629d2e68","Ky12yw1w+VikNpv7"]]],"/vision/vision_wasm_nosimd_internal.wasm":["application/wasm",10647962,true,[["cdbf9021534687e4bc8e0066fa166846bb9b","oKz06/Jh8lJy6Rmu"],["738d597198a6c3ad43f7799ef5782c7396d8","vudXVGbc+9fQdXVy"]]],"/xiaobang/0-0.webp":["image/webp",16748,false,[["4dcb284b3b9b166756e8e79cf92d3a009bec","u3PQeDv4GRViVYDG"]]],"/xiaobang/0-1.webp":["image/webp",15366,false,[["341aee63319d0772af07c8f04a36db42810c","iQzHv5MeB0cCMZCM"]]],"/xiaobang/0-2.webp":["image/webp",14882,false,[["d40bdec4e71d57e3e63c23ae1848d48dbb2e","eoNNtX1N8Li7oVqr"]]],"/xiaobang/0-3.webp":["image/webp",14222,false,[["c94ab309e3f89ba6b4096572156a3365e081","wOkh8puIrmSFpUXK"]]],"/xiaobang/0-4.webp":["image/webp",16714,false,[["5c029fd616b3338de7bb566b9059b8f181ca","zqQ3WetXRvmXo26K"]]],"/xiaobang/0-5.webp":["image/webp",16578,false,[["7ec965d8e6dbef511d486cbc51805e66fec3","Xl4HdqzuO7fZnq8Y"]]],"/xiaobang/0-6.webp":["image/webp",14308,false,[["38c0685da6faf595da5a502d1ba5fc1b5105","n53LUWW5AlUrsTyS"]]],"/xiaobang/0-7.webp":["image/webp",15384,false,[["6c9c3a912cb20cc3ae310021216058fdbbab","5hAX3RNOWg0WuH30"]]],"/xiaobang/1-0.webp":["image/webp",15340,false,[["fdd13fc249a1cf2efc8464a6505f268f8111","LsTEpudfVXOkVtAH"]]],"/xiaobang/1-1.webp":["image/webp",15452,false,[["f1948cd4d1bcdea52c0dabed437124629da9","XeIxN1D3Qwq5gQhE"]]],"/xiaobang/1-2.webp":["image/webp",14366,false,[["eefab49e7570bf8bafd8cee960d6c6bf23e5","92w3mDFKOD3GsI6y"]]],"/xiaobang/1-3.webp":["image/webp",15380,false,[["d13adb5ee1dcdaf0fa9f300b9620be76c34e","3JiuzYlWMMvamM91"]]],"/xiaobang/1-4.webp":["image/webp",15436,false,[["410ca6f303a8c05db3651b3330f81e4ff5f7","brd6xf9Qn0zjuUxx"]]],"/xiaobang/1-5.webp":["image/webp",15654,false,[["f4abd44aedade1cd3a55596255a6031df119","JpkBzcMDX54B31OQ"]]],"/xiaobang/1-6.webp":["image/webp",16212,false,[["9d442638beeb22de62f6bb71a3ae2793b899","HOyUk5BBuZ+B4+JJ"]]],"/xiaobang/1-7.webp":["image/webp",15168,false,[["9367658fe561ece2ed6fc3b57f671e09566b","2VJo4xg2Kg+agepa"]]],"/xiaobang/2-0.webp":["image/webp",16966,false,[["ed3b8281d2874f87fe8b4816beb4b29082ab","72oG5LzzvQDe8DC0"]]],"/xiaobang/2-1.webp":["image/webp",16734,false,[["5aba0b367f13b808c87c605d11035767cabf","6bdFjmtkyCKkiRuE"]]],"/xiaobang/2-2.webp":["image/webp",13958,false,[["7a62dd70fd221db935060318504c70b7e199","PgBHA8zNiiLnIucH"]]],"/xiaobang/2-3.webp":["image/webp",14428,false,[["03b1a6ed6c20dfc26239afd757ccab4f08b3","OXyeT+0vhvbcYfDV"]]],"/xiaobang/2-4.webp":["image/webp",16822,false,[["87c1736b8f601593209353a2eb1ded9f77a8","ElVyCEkB0H4aowea"]]],"/xiaobang/2-5.webp":["image/webp",15172,false,[["6418e4dacdef0a68f3174df84f7675bfe2fa","BSo2J01tO9mFBv4D"]]],"/xiaobang/2-6.webp":["image/webp",13898,false,[["613a655471a70b397a7f0f33e4fd8f8e07d2","rwuWN3Pv4MLDMLNI"]]],"/xiaobang/2-7.webp":["image/webp",15358,false,[["a5e01e120b5e55e1e2049eeed2fff07559cb","tWn2gceq/VyXlDTj"]]],"/xiaobang/3-0.webp":["image/webp",15682,false,[["58edc039f5659fd4e4a78cfd67b4935ad8e2","h/cEic0egi90xtt5"]]],"/xiaobang/3-1.webp":["image/webp",15376,false,[["9e0ba15fd7b355e7f91c75f824c01506c9c3","sBx1UZSBWp3AvU47"]]],"/xiaobang/3-2.webp":["image/webp",15248,false,[["f3ed2672475afa8d56bce6fb949a8ddbef47","VCPH0bHWeFNjAYm5"]]],"/xiaobang/3-3.webp":["image/webp",14462,false,[["ee7b2d5b78e623ab7cb909e568d2e6a5c136","W887/l4JnaVajuDU"]]],"/xiaobang/3-4.webp":["image/webp",15604,false,[["0bffd269e0a46016fee2f56dc2a41f1542a8","H8eneU8insqVlauN"]]],"/xiaobang/3-5.webp":["image/webp",15348,false,[["1cc16ddda3318826f9eef402ccf31ec461a4","dDmVLnNLuIVhmYs5"]]],"/xiaobang/3-6.webp":["image/webp",15302,false,[["57f1aba46489c0b4a252ad473a73548dc246","+bnYnIc8Z2nk9tCa"]]],"/xiaobang/3-7.webp":["image/webp",16796,false,[["d346fe591270e44ded58c86e9580f7f6cdaf","CMQbplzyehNsQTqS"]]],"/xiaobang/4-0.webp":["image/webp",15488,false,[["b90a6a3ba3286cb060b8706d9c71a56b032b","zSPGUsbFPmIqn5CY"]]],"/xiaobang/4-1.webp":["image/webp",16200,false,[["e30c4e2c2775970c5e1667a24535825c30ef","HKTWUZ8py3giwOoP"]]],"/xiaobang/4-2.webp":["image/webp",15288,false,[["f3803849e2e29759aac31967cb14661a67dc","WKeB+B9vDK/mZwaX"]]],"/xiaobang/4-3.webp":["image/webp",16874,false,[["6a5496c0bf6c8abe1bea0d37ac9a4c4f61aa","MFgdGrB4kPz88FHl"]]],"/xiaobang/4-4.webp":["image/webp",15564,false,[["5d7985704bb1b39f364d45c90331a04c61ae","lygBuux0/JNuZP9Z"]]],"/xiaobang/4-5.webp":["image/webp",16072,false,[["14a991241a027719f0e4c80092f78ecfd3de","ZHWwDiTBPxx6O5Hw"]]],"/xiaobang/4-6.webp":["image/webp",14284,false,[["bde68c1ea4497f72be0d885f83cf453112f4","vB9RsiuyJK91ep+f"]]],"/xiaobang/4-7.webp":["image/webp",17298,false,[["12a7e2c59bccbab37024b32da1dd48add96d","lpAdUXBXivfbFvne"]]],"/xiaobang/atlas/0-0.webp":["image/webp",305554,false,[["77bf16fcd617187f3b6613ee033413e1514e","Cd4uDGNHqqiO6bRf"]]],"/xiaobang/atlas/0-1.webp":["image/webp",279390,false,[["45a8ac171889ef22da921b40b7ed643d5d12","Ighl+SKp3dmVmMjs"]]],"/xiaobang/atlas/0-2.webp":["image/webp",266482,false,[["2f471d08675f3748be638e5659463b993b1c","YjRd2m37bxevIdCs"]]],"/xiaobang/atlas/0-3.webp":["image/webp",284638,false,[["b25c4dc98d2ef058b0f9ea5f7c7b16ce4c27","Nq2DwulYBvZcZPkl"]]],"/xiaobang/atlas/0-4.webp":["image/webp",315148,false,[["f987c3ca27a1728e0f0ac33bd46606c584bb","5/OopDxUPzKuyH5l"]]],"/xiaobang/atlas/0-5.webp":["image/webp",287482,false,[["b5c4fc4889b25d0d2d1aceb876e7f2e72a77","BTdxbW5QbaCnlqkg"]]],"/xiaobang/atlas/0-6.webp":["image/webp",270620,false,[["61b31a16c1e8a44334a4edbfcfa85161b630","6/RB+uCPGSsPUUkX"]]],"/xiaobang/atlas/0-7.webp":["image/webp",297064,false,[["f7cc724ee76094749446bd8517b6ecf64658","+rPyV9X2FKFbx9np"]]],"/xiaobang/atlas/1-0.webp":["image/webp",287592,false,[["64b132a9f07078a73f6079218c1e6bbde314","1VGA4bN6WgUzC8nW"]]],"/xiaobang/atlas/1-1.webp":["image/webp",278784,false,[["7f9b227b41d7b3d38e82d938fdf025d257c3","DbVhLj5wtMpBbkK1"]]],"/xiaobang/atlas/1-2.webp":["image/webp",268314,false,[["117be16dcd1183f1c34bc8d792945f2f650e","HAU0MdHuZcE5Qj1t"]]],"/xiaobang/atlas/1-3.webp":["image/webp",288478,false,[["2c2f9795b2555c008b7579e00cb7589c9e09","OSkb2X0NakIr+dPn"]]],"/xiaobang/atlas/1-4.webp":["image/webp",287290,false,[["56ef1993de071d49fe205258ab4308797077","qf5Cz16QxHwA6HKZ"]]],"/xiaobang/atlas/1-5.webp":["image/webp",301628,false,[["64628ac21f40b5fdb47e786973df95e2e6b7","ef4CfrTO0txdCvw1"]]],"/xiaobang/atlas/1-6.webp":["image/webp",311190,false,[["a03eb6874136b9252c130e7748fb6c373914","6PO8cdClGNKcV8a+"]]],"/xiaobang/atlas/1-7.webp":["image/webp",289066,false,[["a1a5d965ede1d6dab34d4ea427a6a36fa5bd","yz6ZJ8zlZoB3UGws"]]],"/xiaobang/atlas/2-0.webp":["image/webp",315762,false,[["e59fc6c7d674aa6e750e69221d64afb4946d","ZghRaPKb91D+PxJ4"]]],"/xiaobang/atlas/2-1.webp":["image/webp",283742,false,[["65c99d25cffddc72136b0d547a53cbc44297","0X2qFGXsesezL7tE"]]],"/xiaobang/atlas/2-2.webp":["image/webp",256990,false,[["2e0ecb78945ff139e502d0dba4693b1d701c","p4Eu7F0SXJVnt0bu"]]],"/xiaobang/atlas/2-3.webp":["image/webp",287226,false,[["80bb89edf475acabdbe5e843661065318e16","KA4mnXTWMCWV7TLJ"]]],"/xiaobang/atlas/2-4.webp":["image/webp",309444,false,[["8793e01c6df1ee3adcf26da4c6aa52c45347","cFA5MMHwMUQ1+rc2"]]],"/xiaobang/atlas/2-5.webp":["image/webp",268696,false,[["fd63d06072978ca4d53a5fe3d49a643a2b4a","tdavnVaQH67edQ3z"]]],"/xiaobang/atlas/2-6.webp":["image/webp",266744,false,[["813c44e022d28a2af83d5d95a1d453468235","CP2KwiUp+nkUPID/"]]],"/xiaobang/atlas/2-7.webp":["image/webp",302426,false,[["e803c792cb46d58c5b0914d625e8f53b8e3f","kKOHJvUE/KIY2J4A"]]],"/xiaobang/atlas/3-0.webp":["image/webp",291488,false,[["68b8dbd5b782d97cd5d89ac91f0ba145f0e1","p/cFbUD6R1KA6FHS"]]],"/xiaobang/atlas/3-1.webp":["image/webp",283368,false,[["d1e059395bd6693100976f5bfc0350341467","kUPWrD4j77KLOUrN"]]],"/xiaobang/atlas/3-2.webp":["image/webp",274596,false,[["b82b6a05bd69fdffd5d97f3a1bea60501ace","oyYlINxJqdXHVsCs"]]],"/xiaobang/atlas/3-3.webp":["image/webp",276490,false,[["b60472651e992a7a13d28d176f22dba12de0","gArihLO3/Gq0LsGt"]]],"/xiaobang/atlas/3-4.webp":["image/webp",288532,false,[["5c61fbb41565028e83eb274a9665ba89b92a","RbSqNXNM7UkkQIjn"]]],"/xiaobang/atlas/3-5.webp":["image/webp",286774,false,[["6326f6c3207f4a26b48aaa4b0fe9090cf27f","zVhqKkXuk4SCdCLm"]]],"/xiaobang/atlas/3-6.webp":["image/webp",301882,false,[["726b5fac985f1f61cfc3f8ecac2e276a0773","Xp30MmSOJgPt2O8e"]]],"/xiaobang/atlas/3-7.webp":["image/webp",307148,false,[["4a77deb3f1a11a39577ee1d1a5e0ad17953b","RyHiOI/GeLOmhDiz"]]],"/xiaobang/atlas/4-0.webp":["image/webp",298518,false,[["e21d8fe1d316b42d3ced38e5acbcb1d40dbd","a2F2VMh1GGVkTuha"]]],"/xiaobang/atlas/4-1.webp":["image/webp",297640,false,[["09df2ac3f48eafba67b6aec129244209f591","Mn1R4A5D02Ni8o1z"]]],"/xiaobang/atlas/4-2.webp":["image/webp",295846,false,[["d16fb93ed53c3179fc7f206f24ce8214830e","RYJZ3KUl7xjwupxA"]]],"/xiaobang/atlas/4-3.webp":["image/webp",305824,false,[["6d500ca62da3d2d412b759288f369636cf67","M8P5Qh54qQ8iAw3m"]]],"/xiaobang/atlas/4-4.webp":["image/webp",294222,false,[["2e498f609662bdb2bcd6c70952aec7409b63","khqzuat1KyvWIhz4"]]],"/xiaobang/atlas/4-5.webp":["image/webp",287038,false,[["52dc0fd4fb137169bfb951d9c74c65d27845","Ngy26byPS6zPMT85"]]],"/xiaobang/atlas/4-6.webp":["image/webp",287768,false,[["1ecd1fe7f0149d24aaf6fb207828e62dcdd1","bhiM7jpK/AYFWgje"]]],"/xiaobang/atlas/4-7.webp":["image/webp",312832,false,[["c92f785c02f4d23fcbb84e5cefa780cb1c4c","FH+hIugW8ouz7akg"]]],"/xiaobang/atlas/5-0.webp":["image/webp",305554,false,[["1743e723033572a7a2e5a8324c874f466cab","mGkVUIdmwltxw1uF"]]],"/xiaobang/atlas/5-1.webp":["image/webp",279390,false,[["0ab2be3b1471252bc2ddcd5915fe837fc863","aMFvZhCXD0UtPKgi"]]],"/xiaobang/atlas/5-10.webp":["image/webp",254430,false,[["52482eb24c2973b65cfbc546ee12245fc707","zoIqq+C8rsE9Fg++"]]],"/xiaobang/atlas/5-11.webp":["image/webp",276142,false,[["290b242c8f7bf82868c563f087ea03bd23ab","1gsgXOwRJJQ5PtTz"]]],"/xiaobang/atlas/5-12.webp":["image/webp",288286,false,[["c050fa63c9d6f5b82377ed3c33a851fb719f","DKVowOrDiJ/3/DjH"]]],"/xiaobang/atlas/5-13.webp":["image/webp",289712,false,[["e1394c1b5b76304f2d82efb8775ff0165c6b","3Sy3SN2tArJzsFwg"]]],"/xiaobang/atlas/5-14.webp":["image/webp",288808,false,[["5548b195317981b97afe88343797e66d146c","5W5MKWJhQ37v6oKi"]]],"/xiaobang/atlas/5-15.webp":["image/webp",287644,false,[["0808da79184fe88365cda1d6ee87bf6e4fca","d+SQL1l7MSN3U77D"]]],"/xiaobang/atlas/5-16.webp":["image/webp",301992,false,[["0cb712297354641437e8185556a787a4d2c3","TlqP7LHEivLgY7rl"]]],"/xiaobang/atlas/5-17.webp":["image/webp",296630,false,[["6d30ae980c3d49ddd7d761e997a7efd4dfc2","h3JMFGr5cybP6cJC"]]],"/xiaobang/atlas/5-18.webp":["image/webp",294130,false,[["06588f154b982306c07fa78a858e40a2bb9a","a/hGvHGIH5TbFKG6"]]],"/xiaobang/atlas/5-19.webp":["image/webp",303284,false,[["698503a6910efeddfeeb08310e0ffed11153","QhaCf8AgSPEtbien"]]],"/xiaobang/atlas/5-2.webp":["image/webp",266482,false,[["3cefcc2ee794d13ff9b75808d06c81580789","lwwaRUBekk5kGjNy"]]],"/xiaobang/atlas/5-20.webp":["image/webp",296998,false,[["6b852cc3e0bbbb6c1f7be8a863060f1ece90","/u+EQjhAUF0vaizq"]]],"/xiaobang/atlas/5-21.webp":["image/webp",285386,false,[["543c27cac206331a725f1c71daa7e0f89da0","hVKzze8J9C6CggAP"]]],"/xiaobang/atlas/5-22.webp":["image/webp",285860,false,[["25f97b8913e7c19d8b150ca6f3e36fa599dc","VdLwV2IvnDbs3oIZ"]]],"/xiaobang/atlas/5-23.webp":["image/webp",320684,false,[["d33fa5af05136b1a6016d476a18ac72389a5","I+iXXmhR9+8+PU0R"]]],"/xiaobang/atlas/5-3.webp":["image/webp",273994,false,[["3f4bc75605752712176ff9a63f1f32430109","TILmEiJ6JvAprRFW"]]],"/xiaobang/atlas/5-4.webp":["image/webp",287084,false,[["3b042c4325b12dc5eb21cf8d98ae49abd443","USI/OdVip+ltqu/H"]]],"/xiaobang/atlas/5-5.webp":["image/webp",291144,false,[["5387b56306913f76c3816b8c7a792de859c8","rx4AtuNuNytVA8O7"]]],"/xiaobang/atlas/5-6.webp":["image/webp",288056,false,[["c46c9e2971c6f7ce6fd188846393c9f9ff2a","lPjfl4e0RaUpqOIX"]]],"/xiaobang/atlas/5-7.webp":["image/webp",305778,false,[["ee0a24b1a7e341b837fccbf8d15c29c6d083","+rjXDi8q3dw/uRvi"]]],"/xiaobang/atlas/5-8.webp":["image/webp",316978,false,[["b6eb5c8b5b15e8f51e92c6aecdc11f45554b","IhCrXy6jj1imKOMB"]]],"/xiaobang/atlas/5-9.webp":["image/webp",283652,false,[["d912c21fa7c2464c9b32ae2c4bc745446f66","01/iv2Jd+EyaID7p"]]],"/xiaobang/cover0.webp":["image/webp",101644,false,[["0c6440da2cc801e2108b0003d3931e56e50b","ST066c8fG3zL3eQk"]]],"/xiaobang/cover1.webp":["image/webp",94820,false,[["67cf1b3d1b8f663c501fa54146e65ba3ebb6","DcTZzJdkHupgRib7"]]],"/xiaobang/cover2.webp":["image/webp",85670,false,[["53135df316623abc082875ef7d5cd78fd3eb","OBEGO+40JePwZIFU"]]],"/xiaobang/cover3.webp":["image/webp",93544,false,[["1556b6a457d7dddbb89c1395780ac2977654","BosThsrpKT/I9/eL"]]],"/xiaobang/cover4.webp":["image/webp",92954,false,[["c2fc704151d26b1605b452d41b1249dbacd1","Qvk84mWMwGrkKTSS"]]],"/xiaobang/cover5.webp":["image/webp",94088,false,[["a614a172077b04fea071b3617c40fdbce94f","jH/h7UX/qdtZRvtE"]]],"/xiaobang/lion-beats.webp":["image/webp",220710,false,[["bfd5adc9b19e1d50ba3469c2d23ef3e7a1e9","kve0Txn/C2Dotlva"]]],"/xiaobang/lion.webp":["image/webp",104080,false,[["d0a79cb8d682d0f3c448e26c02fd3b77dcf6","ClFAcIyREptnRjxH"]]],"/xiaobang/views.webp":["image/webp",447384,false,[["c5315aa486b480dc7dc0fac06dcb7b952f6e","4GMzQBx5LoPOB2OD"]]],"/xiaobang/welcome.webp":["image/webp",302650,false,[["34f766f5f24908b8647d04e29b92de36a13e","enC1uclXDWVfjdPw"]]]}
const proof = {"iv":"OxyqRLBhkkwQ2YzS","ct":"nfDuz7FzQ/uap1sx/BaLNlMUfLeDmxpITTyDps7FV3E="}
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
