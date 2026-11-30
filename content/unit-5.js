// Unit 5: original lesson content

window.VisionAtlasUnits = window.VisionAtlasUnits || {};
window.VisionAtlasUnits[5] = [
  {
    "index": 49,
    "lesson": {
      "week": 11,
      "part": 1,
      "title": "Introduction to Diffusion Models: DDPMs",
      "why": "",
      "answer": "A diffusion model learns to make an image by gradually removing noise. During training, a clean picture is deliberately corrupted with increasing amounts of random noise. The model learns how to estimate that noise from the damaged picture. During generation, we begin with random noise and repeatedly apply the learned denoising process until an image appears. A DDPM describes this as a sequence of forward noising steps and learned reverse denoising steps.",
      "sections": [
        {
          "title": "Forward diffusion",
          "text": "In T steps, small amounts of Gaussian noise are added to a clean image according to a variance schedule. At large t, the sample approaches noise."
        },
        {
          "title": "Reverse generation",
          "text": "A neural network, commonly a U-Net, predicts noise (or an equivalent target) from a noisy sample and its timestep. A sampler repeatedly uses these predictions to recover a clean image."
        },
        {
          "title": "Training",
          "text": "Generate a noisy example at a randomly chosen timestep and train the model to predict the noise used. This allows training without running all T forward steps for each example."
        },
        {
          "title": "Exam sketch",
          "text": "Draw x₀ (clean image) → x₁ → ... → xT (noise), then arrows in reverse from xT to a generated x₀."
        }
      ],
      "formula": [
        {
          "latex": "x_t=\\sqrt{\\bar\\alpha_t}\\,x_0+\\sqrt{1-\\bar\\alpha_t}\\,\\epsilon",
          "defs": "x₀: original image; xₜ: noisy image at step t; ᾱₜ: cumulative product of 1−β values; ε: standard Gaussian noise.",
          "svg": "<mjx-container class=\"MathJax\" jax=\"SVG\" display=\"true\"><svg style=\"max-width:100%;height:auto;vertical-align: -0.491ex;\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24.737ex\" height=\"2.851ex\" role=\"img\" focusable=\"false\" viewBox=\"0 -1042.9 10933.8 1260\"><g stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" transform=\"scale(1,-1)\"><g data-mml-node=\"math\"><g data-mml-node=\"msub\"><g data-mml-node=\"mi\"><path data-c=\"1D465\" d=\"M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z\"><\/path><\/g><g data-mml-node=\"mi\" transform=\"translate(605,-150) scale(0.707)\"><path data-c=\"1D461\" d=\"M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z\"><\/path><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(1188,0)\"><path data-c=\"3D\" d=\"M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z\"><\/path><\/g><g data-mml-node=\"msqrt\" transform=\"translate(2243.8,0)\"><g transform=\"translate(1020,0)\"><g data-mml-node=\"msub\"><g data-mml-node=\"TeXAtom\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"mover\"><g data-mml-node=\"mi\"><path data-c=\"1D6FC\" d=\"M34 156Q34 270 120 356T309 442Q379 442 421 402T478 304Q484 275 485 237V208Q534 282 560 374Q564 388 566 390T582 393Q603 393 603 385Q603 376 594 346T558 261T497 161L486 147L487 123Q489 67 495 47T514 26Q528 28 540 37T557 60Q559 67 562 68T577 70Q597 70 597 62Q597 56 591 43Q579 19 556 5T512 -10H505Q438 -10 414 62L411 69L400 61Q390 53 370 41T325 18T267 -2T203 -11Q124 -11 79 39T34 156ZM208 26Q257 26 306 47T379 90L403 112Q401 255 396 290Q382 405 304 405Q235 405 183 332Q156 292 139 224T121 120Q121 71 146 49T208 26Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(347.8,3) translate(-250 0)\"><path data-c=\"AF\" d=\"M69 544V590H430V544H69Z\"><\/path><\/g><\/g><\/g><g data-mml-node=\"mi\" transform=\"translate(673,-150) scale(0.707)\"><path data-c=\"1D461\" d=\"M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z\"><\/path><\/g><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(0,132.9)\"><path data-c=\"221A\" d=\"M263 249Q264 249 315 130T417 -108T470 -228L725 302Q981 837 982 839Q989 850 1001 850Q1008 850 1013 844T1020 832V826L741 243Q645 43 540 -176Q479 -303 469 -324T453 -348Q449 -350 436 -350L424 -349L315 -96Q206 156 205 156L171 130Q138 104 137 104L111 130L263 249Z\"><\/path><\/g><rect width=\"978.3\" height=\"60\" x=\"1020\" y=\"922.9\"><\/rect><\/g><g data-mml-node=\"mstyle\" transform=\"translate(4242.1,0)\"><g data-mml-node=\"mspace\"><\/g><\/g><g data-mml-node=\"msub\" transform=\"translate(4409.1,0)\"><g data-mml-node=\"mi\"><path data-c=\"1D465\" d=\"M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z\"><\/path><\/g><g data-mml-node=\"mn\" transform=\"translate(605,-150) scale(0.707)\"><path data-c=\"30\" d=\"M96 585Q152 666 249 666Q297 666 345 640T423 548Q460 465 460 320Q460 165 417 83Q397 41 362 16T301 -15T250 -22Q224 -22 198 -16T137 16T82 83Q39 165 39 320Q39 494 96 585ZM321 597Q291 629 250 629Q208 629 178 597Q153 571 145 525T137 333Q137 175 145 125T181 46Q209 16 250 16Q290 16 318 46Q347 76 354 130T362 333Q362 478 354 524T321 597Z\"><\/path><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(5639.9,0)\"><path data-c=\"2B\" d=\"M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z\"><\/path><\/g><g data-mml-node=\"msqrt\" transform=\"translate(6640.1,0)\"><g transform=\"translate(1020,0)\"><g data-mml-node=\"mn\"><path data-c=\"31\" d=\"M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(722.2,0)\"><path data-c=\"2212\" d=\"M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z\"><\/path><\/g><g data-mml-node=\"msub\" transform=\"translate(1722.4,0)\"><g data-mml-node=\"TeXAtom\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"mover\"><g data-mml-node=\"mi\"><path data-c=\"1D6FC\" d=\"M34 156Q34 270 120 356T309 442Q379 442 421 402T478 304Q484 275 485 237V208Q534 282 560 374Q564 388 566 390T582 393Q603 393 603 385Q603 376 594 346T558 261T497 161L486 147L487 123Q489 67 495 47T514 26Q528 28 540 37T557 60Q559 67 562 68T577 70Q597 70 597 62Q597 56 591 43Q579 19 556 5T512 -10H505Q438 -10 414 62L411 69L400 61Q390 53 370 41T325 18T267 -2T203 -11Q124 -11 79 39T34 156ZM208 26Q257 26 306 47T379 90L403 112Q401 255 396 290Q382 405 304 405Q235 405 183 332Q156 292 139 224T121 120Q121 71 146 49T208 26Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(347.8,3) translate(-250 0)\"><path data-c=\"AF\" d=\"M69 544V590H430V544H69Z\"><\/path><\/g><\/g><\/g><g data-mml-node=\"mi\" transform=\"translate(673,-150) scale(0.707)\"><path data-c=\"1D461\" d=\"M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z\"><\/path><\/g><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(0,132.9)\"><path data-c=\"221A\" d=\"M263 249Q264 249 315 130T417 -108T470 -228L725 302Q981 837 982 839Q989 850 1001 850Q1008 850 1013 844T1020 832V826L741 243Q645 43 540 -176Q479 -303 469 -324T453 -348Q449 -350 436 -350L424 -349L315 -96Q206 156 205 156L171 130Q138 104 137 104L111 130L263 249Z\"><\/path><\/g><rect width=\"2700.7\" height=\"60\" x=\"1020\" y=\"922.9\"><\/rect><\/g><g data-mml-node=\"mstyle\" transform=\"translate(10360.8,0)\"><g data-mml-node=\"mspace\"><\/g><\/g><g data-mml-node=\"mi\" transform=\"translate(10527.8,0)\"><path data-c=\"1D716\" d=\"M227 -11Q149 -11 95 41T40 174Q40 262 87 322Q121 367 173 396T287 430Q289 431 329 431H367Q382 426 382 411Q382 385 341 385H325H312Q191 385 154 277L150 265H327Q340 256 340 246Q340 228 320 219H138V217Q128 187 128 143Q128 77 160 52T231 26Q258 26 284 36T326 57T343 68Q350 68 354 58T358 39Q358 36 357 35Q354 31 337 21T289 0T227 -11Z\"><\/path><\/g><\/g><\/g><\/svg><\/mjx-container>"
        }
      ],
      "example": "At a small timestep, the image remains recognizable; at a large timestep it becomes almost entirely noise. Generation runs the learned process backward.",
      "diagram": "diffusion",
      "source_part": 1,
      "source": {
        "filename": "External research references (not included in uploaded lecture PDFs)",
        "label": "External reference",
        "slides": 0,
        "references": [
          [
            "DDPM paper (NeurIPS 2020)",
            "https://proceedings.neurips.cc/paper/2020/hash/4c5bcfec8584af0d967f1ab10179ca4b-Abstract.html"
          ]
        ]
      },
      "id": "w11-introduction-to-diffusion-models-ddpms",
      "optional": false,
      "supplement": false,
      "pending": false,
      "external_source": true,
      "readable_revision": true
    }
  },
  {
    "index": 50,
    "lesson": {
      "week": 11,
      "part": 2,
      "title": "Classifier and Classifier-Free Diffusion Guidance",
      "why": "",
      "answer": "Diffusion guidance helps the generated image follow a desired class or text prompt more closely. Without guidance, the denoising model may produce a valid image that does not match the requested subject. Classifier guidance uses feedback from an additional classifier to steer the steps. Classifier-free guidance instead combines a conditional prediction with an unconditional one from the diffusion model itself. Increasing guidance often strengthens prompt matching, but pushing it too far can reduce variety or introduce artifacts.",
      "sections": [
        {
          "title": "Classifier guidance",
          "text": "Use the gradient of a separate classifier to steer denoising toward the desired class. This requires a classifier that works on noisy inputs."
        },
        {
          "title": "Classifier-free guidance (CFG)",
          "text": "Train or use one diffusion model that can predict both conditional and unconditional outputs. Combine the two predictions during sampling without a separate classifier."
        },
        {
          "title": "Guidance scale",
          "text": "A larger scale emphasizes the conditioning signal. Excessive scales can produce artifacts or reduce diversity; the correct value is a quality-versus-diversity trade-off."
        }
      ],
      "formula": [
        {
          "latex": "\\hat\\epsilon=\\epsilon_{\\mathrm{uncond}}+s\\left(\\epsilon_{\\mathrm{cond}}-\\epsilon_{\\mathrm{uncond}}\\right)",
          "defs": "ε̂: guided noise prediction; εcond/εuncond: conditional/unconditional predictions; s: guidance scale (under this convention, s=1 gives the conditional prediction).",
          "svg": "<mjx-container class=\"MathJax\" jax=\"SVG\" display=\"true\"><svg style=\"max-width:100%;height:auto;vertical-align: -0.566ex;\" xmlns=\"http://www.w3.org/2000/svg\" width=\"29.41ex\" height=\"2.398ex\" role=\"img\" focusable=\"false\" viewBox=\"0 -810 12999.2 1060\"><g stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" transform=\"scale(1,-1)\"><g data-mml-node=\"math\"><g data-mml-node=\"TeXAtom\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"mover\"><g data-mml-node=\"mi\"><path data-c=\"1D716\" d=\"M227 -11Q149 -11 95 41T40 174Q40 262 87 322Q121 367 173 396T287 430Q289 431 329 431H367Q382 426 382 411Q382 385 341 385H325H312Q191 385 154 277L150 265H327Q340 256 340 246Q340 228 320 219H138V217Q128 187 128 143Q128 77 160 52T231 26Q258 26 284 36T326 57T343 68Q350 68 354 58T358 39Q358 36 357 35Q354 31 337 21T289 0T227 -11Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(258.6,16) translate(-250 0)\"><path data-c=\"5E\" d=\"M112 560L249 694L257 686Q387 562 387 560L361 531Q359 532 303 581L250 627L195 580Q182 569 169 557T148 538L140 532Q138 530 125 546L112 560Z\"><\/path><\/g><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(683.8,0)\"><path data-c=\"3D\" d=\"M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z\"><\/path><\/g><g data-mml-node=\"msub\" transform=\"translate(1739.6,0)\"><g data-mml-node=\"mi\"><path data-c=\"1D716\" d=\"M227 -11Q149 -11 95 41T40 174Q40 262 87 322Q121 367 173 396T287 430Q289 431 329 431H367Q382 426 382 411Q382 385 341 385H325H312Q191 385 154 277L150 265H327Q340 256 340 246Q340 228 320 219H138V217Q128 187 128 143Q128 77 160 52T231 26Q258 26 284 36T326 57T343 68Q350 68 354 58T358 39Q358 36 357 35Q354 31 337 21T289 0T227 -11Z\"><\/path><\/g><g data-mml-node=\"TeXAtom\" transform=\"translate(439,-150) scale(0.707)\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"TeXAtom\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"mi\"><path data-c=\"75\" d=\"M383 58Q327 -10 256 -10H249Q124 -10 105 89Q104 96 103 226Q102 335 102 348T96 369Q86 385 36 385H25V408Q25 431 27 431L38 432Q48 433 67 434T105 436Q122 437 142 438T172 441T184 442H187V261Q188 77 190 64Q193 49 204 40Q224 26 264 26Q290 26 311 35T343 58T363 90T375 120T379 144Q379 145 379 161T380 201T380 248V315Q380 361 370 372T320 385H302V431Q304 431 378 436T457 442H464V264Q464 84 465 81Q468 61 479 55T524 46H542V0Q540 0 467 -5T390 -11H383V58Z\"><\/path><path data-c=\"6E\" d=\"M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z\" transform=\"translate(556,0)\"><\/path><path data-c=\"63\" d=\"M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z\" transform=\"translate(1112,0)\"><\/path><path data-c=\"6F\" d=\"M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z\" transform=\"translate(1556,0)\"><\/path><path data-c=\"6E\" d=\"M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z\" transform=\"translate(2056,0)\"><\/path><path data-c=\"64\" d=\"M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z\" transform=\"translate(2612,0)\"><\/path><\/g><\/g><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(4690.9,0)\"><path data-c=\"2B\" d=\"M56 237T56 250T70 270H369V420L370 570Q380 583 389 583Q402 583 409 568V270H707Q722 262 722 250T707 230H409V-68Q401 -82 391 -82H389H387Q375 -82 369 -68V230H70Q56 237 56 250Z\"><\/path><\/g><g data-mml-node=\"mi\" transform=\"translate(5691.1,0)\"><path data-c=\"1D460\" d=\"M131 289Q131 321 147 354T203 415T300 442Q362 442 390 415T419 355Q419 323 402 308T364 292Q351 292 340 300T328 326Q328 342 337 354T354 372T367 378Q368 378 368 379Q368 382 361 388T336 399T297 405Q249 405 227 379T204 326Q204 301 223 291T278 274T330 259Q396 230 396 163Q396 135 385 107T352 51T289 7T195 -10Q118 -10 86 19T53 87Q53 126 74 143T118 160Q133 160 146 151T160 120Q160 94 142 76T111 58Q109 57 108 57T107 55Q108 52 115 47T146 34T201 27Q237 27 263 38T301 66T318 97T323 122Q323 150 302 164T254 181T195 196T148 231Q131 256 131 289Z\"><\/path><\/g><g data-mml-node=\"mrow\" transform=\"translate(6326.8,0)\"><g data-mml-node=\"mo\"><path data-c=\"28\" d=\"M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z\"><\/path><\/g><g data-mml-node=\"msub\" transform=\"translate(389,0)\"><g data-mml-node=\"mi\"><path data-c=\"1D716\" d=\"M227 -11Q149 -11 95 41T40 174Q40 262 87 322Q121 367 173 396T287 430Q289 431 329 431H367Q382 426 382 411Q382 385 341 385H325H312Q191 385 154 277L150 265H327Q340 256 340 246Q340 228 320 219H138V217Q128 187 128 143Q128 77 160 52T231 26Q258 26 284 36T326 57T343 68Q350 68 354 58T358 39Q358 36 357 35Q354 31 337 21T289 0T227 -11Z\"><\/path><\/g><g data-mml-node=\"TeXAtom\" transform=\"translate(439,-150) scale(0.707)\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"TeXAtom\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"mi\"><path data-c=\"63\" d=\"M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z\"><\/path><path data-c=\"6F\" d=\"M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z\" transform=\"translate(444,0)\"><\/path><path data-c=\"6E\" d=\"M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z\" transform=\"translate(944,0)\"><\/path><path data-c=\"64\" d=\"M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z\" transform=\"translate(1500,0)\"><\/path><\/g><\/g><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(2554,0)\"><path data-c=\"2212\" d=\"M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z\"><\/path><\/g><g data-mml-node=\"msub\" transform=\"translate(3554.3,0)\"><g data-mml-node=\"mi\"><path data-c=\"1D716\" d=\"M227 -11Q149 -11 95 41T40 174Q40 262 87 322Q121 367 173 396T287 430Q289 431 329 431H367Q382 426 382 411Q382 385 341 385H325H312Q191 385 154 277L150 265H327Q340 256 340 246Q340 228 320 219H138V217Q128 187 128 143Q128 77 160 52T231 26Q258 26 284 36T326 57T343 68Q350 68 354 58T358 39Q358 36 357 35Q354 31 337 21T289 0T227 -11Z\"><\/path><\/g><g data-mml-node=\"TeXAtom\" transform=\"translate(439,-150) scale(0.707)\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"TeXAtom\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"mi\"><path data-c=\"75\" d=\"M383 58Q327 -10 256 -10H249Q124 -10 105 89Q104 96 103 226Q102 335 102 348T96 369Q86 385 36 385H25V408Q25 431 27 431L38 432Q48 433 67 434T105 436Q122 437 142 438T172 441T184 442H187V261Q188 77 190 64Q193 49 204 40Q224 26 264 26Q290 26 311 35T343 58T363 90T375 120T379 144Q379 145 379 161T380 201T380 248V315Q380 361 370 372T320 385H302V431Q304 431 378 436T457 442H464V264Q464 84 465 81Q468 61 479 55T524 46H542V0Q540 0 467 -5T390 -11H383V58Z\"><\/path><path data-c=\"6E\" d=\"M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z\" transform=\"translate(556,0)\"><\/path><path data-c=\"63\" d=\"M370 305T349 305T313 320T297 358Q297 381 312 396Q317 401 317 402T307 404Q281 408 258 408Q209 408 178 376Q131 329 131 219Q131 137 162 90Q203 29 272 29Q313 29 338 55T374 117Q376 125 379 127T395 129H409Q415 123 415 120Q415 116 411 104T395 71T366 33T318 2T249 -11Q163 -11 99 53T34 214Q34 318 99 383T250 448T370 421T404 357Q404 334 387 320Z\" transform=\"translate(1112,0)\"><\/path><path data-c=\"6F\" d=\"M28 214Q28 309 93 378T250 448Q340 448 405 380T471 215Q471 120 407 55T250 -10Q153 -10 91 57T28 214ZM250 30Q372 30 372 193V225V250Q372 272 371 288T364 326T348 362T317 390T268 410Q263 411 252 411Q222 411 195 399Q152 377 139 338T126 246V226Q126 130 145 91Q177 30 250 30Z\" transform=\"translate(1556,0)\"><\/path><path data-c=\"6E\" d=\"M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q450 438 463 329Q464 322 464 190V104Q464 66 466 59T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z\" transform=\"translate(2056,0)\"><\/path><path data-c=\"64\" d=\"M376 495Q376 511 376 535T377 568Q377 613 367 624T316 637H298V660Q298 683 300 683L310 684Q320 685 339 686T376 688Q393 689 413 690T443 693T454 694H457V390Q457 84 458 81Q461 61 472 55T517 46H535V0Q533 0 459 -5T380 -11H373V44L365 37Q307 -11 235 -11Q158 -11 96 50T34 215Q34 315 97 378T244 442Q319 442 376 393V495ZM373 342Q328 405 260 405Q211 405 173 369Q146 341 139 305T131 211Q131 155 138 120T173 59Q203 26 251 26Q322 26 373 103V342Z\" transform=\"translate(2612,0)\"><\/path><\/g><\/g><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(6283.4,0)\"><path data-c=\"29\" d=\"M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z\"><\/path><\/g><\/g><\/g><\/g><\/svg><\/mjx-container>"
        }
      ],
      "example": "For the prompt “a blue bicycle,” CFG biases the sampled image toward that description instead of generating an arbitrary scene.",
      "diagram": "guidance",
      "source_part": 2,
      "source": {
        "filename": "External research references (not included in uploaded lecture PDFs)",
        "label": "External reference",
        "slides": 0,
        "references": [
          [
            "Classifier guidance (Dhariwal and Nichol, 2021)",
            "https://arxiv.org/abs/2105.05233"
          ],
          [
            "Classifier-Free Diffusion Guidance (Ho and Salimans, 2022)",
            "https://arxiv.org/abs/2207.12598"
          ]
        ]
      },
      "id": "w11-classifier-and-classifier-free-diffusion-guidance",
      "optional": false,
      "supplement": false,
      "pending": false,
      "external_source": true,
      "readable_revision": true
    }
  },
  {
    "index": 51,
    "lesson": {
      "week": 11,
      "part": 3,
      "title": "Text-conditioned Diffusion Models",
      "why": "",
      "answer": "A text-conditioned diffusion model creates images from written descriptions. A text encoder first converts the prompt into numerical features. The denoising network uses those features to decide how the noisy image should change at each reverse step. For example, a prompt about a red boat at sunset supplies information about the object, color and setting. In latent diffusion, this process happens in a compressed image representation, making generation less computationally expensive.",
      "sections": [
        {
          "title": "Text conditioning",
          "text": "A text encoder converts the prompt into embeddings. The denoising network uses the embeddings, often through cross-attention, to connect image features with the described objects and attributes."
        },
        {
          "title": "Latent diffusion",
          "text": "Instead of denoising large pixel images directly, a latent diffusion model denoises compressed representations and then decodes them into images, reducing computational cost."
        },
        {
          "title": "Guidance",
          "text": "Classifier-free guidance can strengthen text adherence by combining conditional and unconditional noise predictions."
        }
      ],
      "formula": [],
      "example": "For “a red boat on a lake at sunset,” text embeddings supply the objects, color and setting that guide the image generation process.",
      "diagram": "text2image",
      "source_part": 3,
      "source": {
        "filename": "External research references (not included in uploaded lecture PDFs)",
        "label": "External reference",
        "slides": 0,
        "references": [
          [
            "Latent Diffusion Models (CVPR 2022)",
            "https://openaccess.thecvf.com/content/CVPR2022/html/Rombach_High-Resolution_Image_Synthesis_With_Latent_Diffusion_Models_CVPR_2022_paper.html"
          ],
          [
            "GLIDE (ICML 2022)",
            "https://proceedings.mlr.press/v162/nichol22a.html"
          ]
        ]
      },
      "id": "w11-text-conditioned-diffusion-models",
      "optional": false,
      "supplement": false,
      "pending": false,
      "external_source": true,
      "readable_revision": true
    }
  },
  {
    "index": 52,
    "lesson": {
      "week": 11,
      "part": 4,
      "title": "Under the Hood: Sampling, Prediction Space, Noise Schedules, Architectures",
      "why": "",
      "answer": "Several design choices control how a diffusion model generates images. A noise schedule decides how much noise is added at different times. The model may learn to predict the noise, the original clean image or a related target. A sampling rule decides how to move from one noisy state to the next during generation. A time-conditioned network, often U-Net-like, performs the prediction. For exams, explain the role of each component rather than memorizing every scheduler name.",
      "sections": [
        {
          "title": "Noise schedule",
          "text": "A schedule chooses the noise variance at each timestep. Linear and cosine schedules differ in how signal-to-noise ratio changes over the diffusion trajectory."
        },
        {
          "title": "Prediction space",
          "text": "A denoiser may be trained to predict added noise ε, the original sample x₀ or a velocity-like target v. Samplers transform these representations into the quantities needed for updates."
        },
        {
          "title": "Sampling",
          "text": "A DDPM-style sampler uses stochastic reverse steps. Deterministic or fewer-step alternatives, such as DDIM, trade off speed and reconstruction/generation behavior."
        },
        {
          "title": "Architecture",
          "text": "A time-conditioned U-Net with residual blocks and attention is a common pixel- or latent-space denoiser. The model receives the noisy image/latent and a timestep embedding."
        }
      ],
      "formula": [
        {
          "latex": "q(x_t\\mid x_{t-1})=\\mathcal N\\left(\\sqrt{1-\\beta_t}\\,x_{t-1},\\,\\beta_t I\\right)",
          "defs": "q: forward transition; βₜ: variance of added Gaussian noise at step t; I: identity covariance matrix.",
          "svg": "<mjx-container class=\"MathJax\" jax=\"SVG\" display=\"true\"><svg style=\"max-width:100%;height:auto;vertical-align: -1.469ex;\" xmlns=\"http://www.w3.org/2000/svg\" width=\"36.463ex\" height=\"4.07ex\" role=\"img\" focusable=\"false\" viewBox=\"0 -1149.5 16116.6 1799\"><g stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" transform=\"scale(1,-1)\"><g data-mml-node=\"math\"><g data-mml-node=\"mi\"><path data-c=\"1D45E\" d=\"M33 157Q33 258 109 349T280 441Q340 441 372 389Q373 390 377 395T388 406T404 418Q438 442 450 442Q454 442 457 439T460 434Q460 425 391 149Q320 -135 320 -139Q320 -147 365 -148H390Q396 -156 396 -157T393 -175Q389 -188 383 -194H370Q339 -192 262 -192Q234 -192 211 -192T174 -192T157 -193Q143 -193 143 -185Q143 -182 145 -170Q149 -154 152 -151T172 -148Q220 -148 230 -141Q238 -136 258 -53T279 32Q279 33 272 29Q224 -10 172 -10Q117 -10 75 30T33 157ZM352 326Q329 405 277 405Q242 405 210 374T160 293Q131 214 119 129Q119 126 119 118T118 106Q118 61 136 44T179 26Q233 26 290 98L298 109L352 326Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(460,0)\"><path data-c=\"28\" d=\"M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z\"><\/path><\/g><g data-mml-node=\"msub\" transform=\"translate(849,0)\"><g data-mml-node=\"mi\"><path data-c=\"1D465\" d=\"M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z\"><\/path><\/g><g data-mml-node=\"mi\" transform=\"translate(605,-150) scale(0.707)\"><path data-c=\"1D461\" d=\"M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z\"><\/path><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(2037,0)\"><path data-c=\"2223\" d=\"M139 -249H137Q125 -249 119 -235V251L120 737Q130 750 139 750Q152 750 159 735V-235Q151 -249 141 -249H139Z\"><\/path><\/g><g data-mml-node=\"msub\" transform=\"translate(2592.8,0)\"><g data-mml-node=\"mi\"><path data-c=\"1D465\" d=\"M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z\"><\/path><\/g><g data-mml-node=\"TeXAtom\" transform=\"translate(605,-150) scale(0.707)\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"mi\"><path data-c=\"1D461\" d=\"M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(361,0)\"><path data-c=\"2212\" d=\"M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z\"><\/path><\/g><g data-mml-node=\"mn\" transform=\"translate(1139,0)\"><path data-c=\"31\" d=\"M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z\"><\/path><\/g><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(4406.8,0)\"><path data-c=\"29\" d=\"M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(5073.5,0)\"><path data-c=\"3D\" d=\"M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z\"><\/path><\/g><g data-mml-node=\"TeXAtom\" data-mjx-texclass=\"ORD\" transform=\"translate(6129.3,0)\"><g data-mml-node=\"mi\"><path data-c=\"4E\" d=\"M343 705Q358 705 358 698Q360 696 370 658T411 524T484 319Q536 174 590 82L595 73L615 152Q646 274 683 407Q729 571 752 637T799 727Q852 780 937 788Q939 788 947 788T958 789H962Q979 789 979 765Q979 722 951 692Q942 683 924 683Q888 681 859 672T818 654T803 639Q784 608 708 322T631 15Q631 14 630 15Q630 17 629 15Q628 14 628 12Q621 -4 601 -17T560 -31Q550 -31 546 -28T530 -7Q484 67 458 123T398 272Q352 392 314 514L306 535V534Q306 533 296 488T272 379T234 239T185 100T127 -7T61 -50Q34 -50 4 -34T-27 8Q-27 33 -12 61T18 90Q21 90 36 77T87 57H92Q109 57 123 78T162 173Q206 299 232 417T265 599T276 667Q284 681 304 693T343 705Z\"><\/path><\/g><\/g><g data-mml-node=\"mrow\" transform=\"translate(7275,0)\"><g data-mml-node=\"mo\" transform=\"translate(0 -0.5)\"><path data-c=\"28\" d=\"M180 96T180 250T205 541T266 770T353 944T444 1069T527 1150H555Q561 1144 561 1141Q561 1137 545 1120T504 1072T447 995T386 878T330 721T288 513T272 251Q272 133 280 56Q293 -87 326 -209T399 -405T475 -531T536 -609T561 -640Q561 -643 555 -649H527Q483 -612 443 -568T353 -443T266 -270T205 -41Z\"><\/path><\/g><g data-mml-node=\"msqrt\" transform=\"translate(597,0)\"><g transform=\"translate(1020,0)\"><g data-mml-node=\"mn\"><path data-c=\"31\" d=\"M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(722.2,0)\"><path data-c=\"2212\" d=\"M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z\"><\/path><\/g><g data-mml-node=\"msub\" transform=\"translate(1722.4,0)\"><g data-mml-node=\"mi\"><path data-c=\"1D6FD\" d=\"M29 -194Q23 -188 23 -186Q23 -183 102 134T186 465Q208 533 243 584T309 658Q365 705 429 705H431Q493 705 533 667T573 570Q573 465 469 396L482 383Q533 332 533 252Q533 139 448 65T257 -10Q227 -10 203 -2T165 17T143 40T131 59T126 65L62 -188Q60 -194 42 -194H29ZM353 431Q392 431 427 419L432 422Q436 426 439 429T449 439T461 453T472 471T484 495T493 524T501 560Q503 569 503 593Q503 611 502 616Q487 667 426 667Q384 667 347 643T286 582T247 514T224 455Q219 439 186 308T152 168Q151 163 151 147Q151 99 173 68Q204 26 260 26Q302 26 349 51T425 137Q441 171 449 214T457 279Q457 337 422 372Q380 358 347 358H337Q258 358 258 389Q258 396 261 403Q275 431 353 431Z\"><\/path><\/g><g data-mml-node=\"mi\" transform=\"translate(599,-150) scale(0.707)\"><path data-c=\"1D461\" d=\"M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z\"><\/path><\/g><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(0,120.8)\"><path data-c=\"221A\" d=\"M263 249Q264 249 315 130T417 -108T470 -228L725 302Q981 837 982 839Q989 850 1001 850Q1008 850 1013 844T1020 832V826L741 243Q645 43 540 -176Q479 -303 469 -324T453 -348Q449 -350 436 -350L424 -349L315 -96Q206 156 205 156L171 130Q138 104 137 104L111 130L263 249Z\"><\/path><\/g><rect width=\"2626.7\" height=\"60\" x=\"1020\" y=\"910.8\"><\/rect><\/g><g data-mml-node=\"mstyle\" transform=\"translate(4243.7,0)\"><g data-mml-node=\"mspace\"><\/g><\/g><g data-mml-node=\"msub\" transform=\"translate(4410.7,0)\"><g data-mml-node=\"mi\"><path data-c=\"1D465\" d=\"M52 289Q59 331 106 386T222 442Q257 442 286 424T329 379Q371 442 430 442Q467 442 494 420T522 361Q522 332 508 314T481 292T458 288Q439 288 427 299T415 328Q415 374 465 391Q454 404 425 404Q412 404 406 402Q368 386 350 336Q290 115 290 78Q290 50 306 38T341 26Q378 26 414 59T463 140Q466 150 469 151T485 153H489Q504 153 504 145Q504 144 502 134Q486 77 440 33T333 -11Q263 -11 227 52Q186 -10 133 -10H127Q78 -10 57 16T35 71Q35 103 54 123T99 143Q142 143 142 101Q142 81 130 66T107 46T94 41L91 40Q91 39 97 36T113 29T132 26Q168 26 194 71Q203 87 217 139T245 247T261 313Q266 340 266 352Q266 380 251 392T217 404Q177 404 142 372T93 290Q91 281 88 280T72 278H58Q52 284 52 289Z\"><\/path><\/g><g data-mml-node=\"TeXAtom\" transform=\"translate(605,-150) scale(0.707)\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"mi\"><path data-c=\"1D461\" d=\"M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(361,0)\"><path data-c=\"2212\" d=\"M84 237T84 250T98 270H679Q694 262 694 250T679 230H98Q84 237 84 250Z\"><\/path><\/g><g data-mml-node=\"mn\" transform=\"translate(1139,0)\"><path data-c=\"31\" d=\"M213 578L200 573Q186 568 160 563T102 556H83V602H102Q149 604 189 617T245 641T273 663Q275 666 285 666Q294 666 302 660V361L303 61Q310 54 315 52T339 48T401 46H427V0H416Q395 3 257 3Q121 3 100 0H88V46H114Q136 46 152 46T177 47T193 50T201 52T207 57T213 61V578Z\"><\/path><\/g><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(6224.7,0)\"><path data-c=\"2C\" d=\"M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z\"><\/path><\/g><g data-mml-node=\"mstyle\" transform=\"translate(6502.7,0)\"><g data-mml-node=\"mspace\"><\/g><\/g><g data-mml-node=\"msub\" transform=\"translate(6836.3,0)\"><g data-mml-node=\"mi\"><path data-c=\"1D6FD\" d=\"M29 -194Q23 -188 23 -186Q23 -183 102 134T186 465Q208 533 243 584T309 658Q365 705 429 705H431Q493 705 533 667T573 570Q573 465 469 396L482 383Q533 332 533 252Q533 139 448 65T257 -10Q227 -10 203 -2T165 17T143 40T131 59T126 65L62 -188Q60 -194 42 -194H29ZM353 431Q392 431 427 419L432 422Q436 426 439 429T449 439T461 453T472 471T484 495T493 524T501 560Q503 569 503 593Q503 611 502 616Q487 667 426 667Q384 667 347 643T286 582T247 514T224 455Q219 439 186 308T152 168Q151 163 151 147Q151 99 173 68Q204 26 260 26Q302 26 349 51T425 137Q441 171 449 214T457 279Q457 337 422 372Q380 358 347 358H337Q258 358 258 389Q258 396 261 403Q275 431 353 431Z\"><\/path><\/g><g data-mml-node=\"mi\" transform=\"translate(599,-150) scale(0.707)\"><path data-c=\"1D461\" d=\"M26 385Q19 392 19 395Q19 399 22 411T27 425Q29 430 36 430T87 431H140L159 511Q162 522 166 540T173 566T179 586T187 603T197 615T211 624T229 626Q247 625 254 615T261 596Q261 589 252 549T232 470L222 433Q222 431 272 431H323Q330 424 330 420Q330 398 317 385H210L174 240Q135 80 135 68Q135 26 162 26Q197 26 230 60T283 144Q285 150 288 151T303 153H307Q322 153 322 145Q322 142 319 133Q314 117 301 95T267 48T216 6T155 -11Q125 -11 98 4T59 56Q57 64 57 83V101L92 241Q127 382 128 383Q128 385 77 385H26Z\"><\/path><\/g><\/g><g data-mml-node=\"mi\" transform=\"translate(7740.6,0)\"><path data-c=\"1D43C\" d=\"M43 1Q26 1 26 10Q26 12 29 24Q34 43 39 45Q42 46 54 46H60Q120 46 136 53Q137 53 138 54Q143 56 149 77T198 273Q210 318 216 344Q286 624 286 626Q284 630 284 631Q274 637 213 637H193Q184 643 189 662Q193 677 195 680T209 683H213Q285 681 359 681Q481 681 487 683H497Q504 676 504 672T501 655T494 639Q491 637 471 637Q440 637 407 634Q393 631 388 623Q381 609 337 432Q326 385 315 341Q245 65 245 59Q245 52 255 50T307 46H339Q345 38 345 37T342 19Q338 6 332 0H316Q279 2 179 2Q143 2 113 2T65 2T43 1Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(8244.6,0) translate(0 -0.5)\"><path data-c=\"29\" d=\"M35 1138Q35 1150 51 1150H56H69Q113 1113 153 1069T243 944T330 771T391 541T416 250T391 -40T330 -270T243 -443T152 -568T69 -649H56Q43 -649 39 -647T35 -637Q65 -607 110 -548Q283 -316 316 56Q324 133 324 251Q324 368 316 445Q278 877 48 1123Q36 1137 35 1138Z\"><\/path><\/g><\/g><\/g><\/g><\/svg><\/mjx-container>"
        }
      ],
      "example": "In a denoising step, the network estimates how much of the current sample is noise; the sampler updates it to a slightly cleaner sample using the chosen schedule.",
      "diagram": "diffusioncore",
      "source_part": 4,
      "source": {
        "filename": "External research references (not included in uploaded lecture PDFs)",
        "label": "External reference",
        "slides": 0,
        "references": [
          [
            "DDPM paper (NeurIPS 2020)",
            "https://proceedings.neurips.cc/paper/2020/hash/4c5bcfec8584af0d967f1ab10179ca4b-Abstract.html"
          ],
          [
            "Diffusers training guide",
            "https://huggingface.co/docs/diffusers/main/tutorials/basic_training"
          ]
        ]
      },
      "id": "w11-under-the-hood-sampling-prediction-space-noise-schedules-architectures",
      "optional": false,
      "supplement": false,
      "pending": false,
      "external_source": true,
      "readable_revision": true
    }
  },
  {
    "index": 53,
    "lesson": {
      "week": 11,
      "part": 5,
      "title": "Code Walkthroughs",
      "why": "",
      "answer": "A diffusion training walkthrough has a simple order. Take a clean image, choose a time step and add the amount of random noise specified by the schedule. The denoising network predicts the noise or another training target, and the difference is used as a loss. For image generation, start with random noise and run the trained model backward through several steps. Text-guided versions also provide a prompt embedding during denoising.",
      "sections": [
        {
          "title": "Prepare data",
          "text": "Normalize training images and create a noise schedule."
        },
        {
          "title": "Training loop",
          "text": "Choose a random timestep, add Gaussian noise to an image, predict the added noise with a time-conditioned network and minimize the prediction error."
        },
        {
          "title": "Generation loop",
          "text": "Start with random noise. Repeatedly call the denoiser and scheduler step until a sample is generated."
        },
        {
          "title": "Conditional generation",
          "text": "When text-conditioned, encode the prompt and pass its embedding to the denoiser; optionally apply classifier-free guidance."
        }
      ],
      "formula": [],
      "example": "",
      "diagram": "",
      "source_part": 5,
      "source": {
        "filename": "External research references (not included in uploaded lecture PDFs)",
        "label": "External reference",
        "slides": 0,
        "references": [
          [
            "Official Diffusers basic training walkthrough",
            "https://huggingface.co/docs/diffusers/main/tutorials/basic_training"
          ]
        ]
      },
      "id": "w11-code-walkthroughs",
      "optional": false,
      "supplement": false,
      "pending": false,
      "external_source": true,
      "readable_revision": true
    }
  },
  {
    "index": 54,
    "lesson": {
      "week": 12,
      "part": 1,
      "title": "Self-Supervised Learning: SimCLR",
      "why": "",
      "answer": "SimCLR is a way to learn useful image features without giving every image a class label. It creates two different augmented versions of the same photograph and treats them as a matching pair. A neural encoder turns both views into feature vectors. Training brings these matching features closer together while separating them from features of other images. The idea is that a model should recognize the same underlying image even when its crop, color or orientation changes.",
      "sections": [
        {
          "title": "Positive pair",
          "text": "Create two independently augmented views of one image. Their embeddings form a positive pair."
        },
        {
          "title": "Negative pairs",
          "text": "Views of different images in the same batch act as negatives; with N original images, the method produces 2N views."
        },
        {
          "title": "Encoder and projection head",
          "text": "A base encoder extracts representation vectors. A projection multilayer perceptron maps them into a space where contrastive loss is applied."
        },
        {
          "title": "Training principle",
          "text": "Optimize agreement between positive pairs using normalized similarity and a temperature-scaled contrastive loss. Strong augmentation is central to the method."
        }
      ],
      "formula": [
        {
          "latex": "\\operatorname{sim}(u,v)=\\frac{u^\\mathsf T v}{\\|u\\|\\,\\|v\\|}",
          "defs": "sim: cosine similarity; u,v: embedding vectors.",
          "svg": "<mjx-container class=\"MathJax\" jax=\"SVG\" display=\"true\"><svg style=\"max-width:100%;height:auto;vertical-align: -2.172ex;\" xmlns=\"http://www.w3.org/2000/svg\" width=\"19.869ex\" height=\"5.623ex\" role=\"img\" focusable=\"false\" viewBox=\"0 -1525.5 8782.2 2485.5\"><g stroke=\"currentColor\" fill=\"currentColor\" stroke-width=\"0\" transform=\"scale(1,-1)\"><g data-mml-node=\"math\"><g data-mml-node=\"mi\"><path data-c=\"73\" d=\"M295 316Q295 356 268 385T190 414Q154 414 128 401Q98 382 98 349Q97 344 98 336T114 312T157 287Q175 282 201 278T245 269T277 256Q294 248 310 236T342 195T359 133Q359 71 321 31T198 -10H190Q138 -10 94 26L86 19L77 10Q71 4 65 -1L54 -11H46H42Q39 -11 33 -5V74V132Q33 153 35 157T45 162H54Q66 162 70 158T75 146T82 119T101 77Q136 26 198 26Q295 26 295 104Q295 133 277 151Q257 175 194 187T111 210Q75 227 54 256T33 318Q33 357 50 384T93 424T143 442T187 447H198Q238 447 268 432L283 424L292 431Q302 440 314 448H322H326Q329 448 335 442V310L329 304H301Q295 310 295 316Z\"><\/path><path data-c=\"69\" d=\"M69 609Q69 637 87 653T131 669Q154 667 171 652T188 609Q188 579 171 564T129 549Q104 549 87 564T69 609ZM247 0Q232 3 143 3Q132 3 106 3T56 1L34 0H26V46H42Q70 46 91 49Q100 53 102 60T104 102V205V293Q104 345 102 359T88 378Q74 385 41 385H30V408Q30 431 32 431L42 432Q52 433 70 434T106 436Q123 437 142 438T171 441T182 442H185V62Q190 52 197 50T232 46H255V0H247Z\" transform=\"translate(394,0)\"><\/path><path data-c=\"6D\" d=\"M41 46H55Q94 46 102 60V68Q102 77 102 91T102 122T103 161T103 203Q103 234 103 269T102 328V351Q99 370 88 376T43 385H25V408Q25 431 27 431L37 432Q47 433 65 434T102 436Q119 437 138 438T167 441T178 442H181V402Q181 364 182 364T187 369T199 384T218 402T247 421T285 437Q305 442 336 442Q351 442 364 440T387 434T406 426T421 417T432 406T441 395T448 384T452 374T455 366L457 361L460 365Q463 369 466 373T475 384T488 397T503 410T523 422T546 432T572 439T603 442Q729 442 740 329Q741 322 741 190V104Q741 66 743 59T754 49Q775 46 803 46H819V0H811L788 1Q764 2 737 2T699 3Q596 3 587 0H579V46H595Q656 46 656 62Q657 64 657 200Q656 335 655 343Q649 371 635 385T611 402T585 404Q540 404 506 370Q479 343 472 315T464 232V168V108Q464 78 465 68T468 55T477 49Q498 46 526 46H542V0H534L510 1Q487 2 460 2T422 3Q319 3 310 0H302V46H318Q379 46 379 62Q380 64 380 200Q379 335 378 343Q372 371 358 385T334 402T308 404Q263 404 229 370Q202 343 195 315T187 232V168V108Q187 78 188 68T191 55T200 49Q221 46 249 46H265V0H257L234 1Q210 2 183 2T145 3Q42 3 33 0H25V46H41Z\" transform=\"translate(672,0)\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(1505,0)\"><path data-c=\"28\" d=\"M94 250Q94 319 104 381T127 488T164 576T202 643T244 695T277 729T302 750H315H319Q333 750 333 741Q333 738 316 720T275 667T226 581T184 443T167 250T184 58T225 -81T274 -167T316 -220T333 -241Q333 -250 318 -250H315H302L274 -226Q180 -141 137 -14T94 250Z\"><\/path><\/g><g data-mml-node=\"mi\" transform=\"translate(1894,0)\"><path data-c=\"1D462\" d=\"M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(2466,0)\"><path data-c=\"2C\" d=\"M78 35T78 60T94 103T137 121Q165 121 187 96T210 8Q210 -27 201 -60T180 -117T154 -158T130 -185T117 -194Q113 -194 104 -185T95 -172Q95 -168 106 -156T131 -126T157 -76T173 -3V9L172 8Q170 7 167 6T161 3T152 1T140 0Q113 0 96 17Z\"><\/path><\/g><g data-mml-node=\"mi\" transform=\"translate(2910.7,0)\"><path data-c=\"1D463\" d=\"M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(3395.7,0)\"><path data-c=\"29\" d=\"M60 749L64 750Q69 750 74 750H86L114 726Q208 641 251 514T294 250Q294 182 284 119T261 12T224 -76T186 -143T145 -194T113 -227T90 -246Q87 -249 86 -250H74Q66 -250 63 -250T58 -247T55 -238Q56 -237 66 -225Q221 -64 221 250T66 725Q56 737 55 738Q55 746 60 749Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(4062.4,0)\"><path data-c=\"3D\" d=\"M56 347Q56 360 70 367H707Q722 359 722 347Q722 336 708 328L390 327H72Q56 332 56 347ZM56 153Q56 168 72 173H708Q722 163 722 153Q722 140 707 133H70Q56 140 56 153Z\"><\/path><\/g><g data-mml-node=\"mfrac\" transform=\"translate(5118.2,0)\"><g data-mml-node=\"mrow\" transform=\"translate(1021.2,676)\"><g data-mml-node=\"msup\"><g data-mml-node=\"mi\"><path data-c=\"1D462\" d=\"M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z\"><\/path><\/g><g data-mml-node=\"TeXAtom\" transform=\"translate(605,363) scale(0.707)\" data-mjx-texclass=\"ORD\"><g data-mml-node=\"mi\"><path data-c=\"1D5B3\" d=\"M36 608V688H644V608H518L392 609V0H288V609L162 608H36Z\"><\/path><\/g><\/g><\/g><g data-mml-node=\"mi\" transform=\"translate(1136.5,0)\"><path data-c=\"1D463\" d=\"M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z\"><\/path><\/g><\/g><g data-mml-node=\"mrow\" transform=\"translate(220,-710)\"><g data-mml-node=\"mo\"><path data-c=\"2225\" d=\"M133 736Q138 750 153 750Q164 750 170 739Q172 735 172 250T170 -239Q164 -250 152 -250Q144 -250 138 -244L137 -243Q133 -241 133 -179T132 250Q132 731 133 736ZM329 739Q334 750 346 750Q353 750 361 744L362 743Q366 741 366 679T367 250T367 -178T362 -243L361 -244Q355 -250 347 -250Q335 -250 329 -239Q327 -235 327 250T329 739Z\"><\/path><\/g><g data-mml-node=\"mi\" transform=\"translate(500,0)\"><path data-c=\"1D462\" d=\"M21 287Q21 295 30 318T55 370T99 420T158 442Q204 442 227 417T250 358Q250 340 216 246T182 105Q182 62 196 45T238 27T291 44T328 78L339 95Q341 99 377 247Q407 367 413 387T427 416Q444 431 463 431Q480 431 488 421T496 402L420 84Q419 79 419 68Q419 43 426 35T447 26Q469 29 482 57T512 145Q514 153 532 153Q551 153 551 144Q550 139 549 130T540 98T523 55T498 17T462 -8Q454 -10 438 -10Q372 -10 347 46Q345 45 336 36T318 21T296 6T267 -6T233 -11Q189 -11 155 7Q103 38 103 113Q103 170 138 262T173 379Q173 380 173 381Q173 390 173 393T169 400T158 404H154Q131 404 112 385T82 344T65 302T57 280Q55 278 41 278H27Q21 284 21 287Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(1072,0)\"><path data-c=\"2225\" d=\"M133 736Q138 750 153 750Q164 750 170 739Q172 735 172 250T170 -239Q164 -250 152 -250Q144 -250 138 -244L137 -243Q133 -241 133 -179T132 250Q132 731 133 736ZM329 739Q334 750 346 750Q353 750 361 744L362 743Q366 741 366 679T367 250T367 -178T362 -243L361 -244Q355 -250 347 -250Q335 -250 329 -239Q327 -235 327 250T329 739Z\"><\/path><\/g><g data-mml-node=\"mstyle\" transform=\"translate(1572,0)\"><g data-mml-node=\"mspace\"><\/g><\/g><g data-mml-node=\"mo\" transform=\"translate(1739,0)\"><path data-c=\"2225\" d=\"M133 736Q138 750 153 750Q164 750 170 739Q172 735 172 250T170 -239Q164 -250 152 -250Q144 -250 138 -244L137 -243Q133 -241 133 -179T132 250Q132 731 133 736ZM329 739Q334 750 346 750Q353 750 361 744L362 743Q366 741 366 679T367 250T367 -178T362 -243L361 -244Q355 -250 347 -250Q335 -250 329 -239Q327 -235 327 250T329 739Z\"><\/path><\/g><g data-mml-node=\"mi\" transform=\"translate(2239,0)\"><path data-c=\"1D463\" d=\"M173 380Q173 405 154 405Q130 405 104 376T61 287Q60 286 59 284T58 281T56 279T53 278T49 278T41 278H27Q21 284 21 287Q21 294 29 316T53 368T97 419T160 441Q202 441 225 417T249 361Q249 344 246 335Q246 329 231 291T200 202T182 113Q182 86 187 69Q200 26 250 26Q287 26 319 60T369 139T398 222T409 277Q409 300 401 317T383 343T365 361T357 383Q357 405 376 424T417 443Q436 443 451 425T467 367Q467 340 455 284T418 159T347 40T241 -11Q177 -11 139 22Q102 54 102 117Q102 148 110 181T151 298Q173 362 173 380Z\"><\/path><\/g><g data-mml-node=\"mo\" transform=\"translate(2724,0)\"><path data-c=\"2225\" d=\"M133 736Q138 750 153 750Q164 750 170 739Q172 735 172 250T170 -239Q164 -250 152 -250Q144 -250 138 -244L137 -243Q133 -241 133 -179T132 250Q132 731 133 736ZM329 739Q334 750 346 750Q353 750 361 744L362 743Q366 741 366 679T367 250T367 -178T362 -243L361 -244Q355 -250 347 -250Q335 -250 329 -239Q327 -235 327 250T329 739Z\"><\/path><\/g><\/g><rect width=\"3424\" height=\"60\" x=\"120\" y=\"220\"><\/rect><\/g><\/g><\/g><\/svg><\/mjx-container>"
        }
      ],
      "example": "If one photo is randomly cropped and separately color-jittered, those two views should map closer together than views from unrelated images.",
      "diagram": "matching",
      "source_part": 1,
      "source": {
        "filename": "DL4CV_Week12_Part02.pdf",
        "label": "Uploaded lecture slides",
        "slides": 0
      },
      "id": "w12-self-supervised-learning-simclr",
      "optional": false,
      "supplement": false,
      "pending": false,
      "readable_revision": true
    }
  },
  {
    "index": 55,
    "lesson": {
      "week": 12,
      "part": 2,
      "title": "Contrastive Learning",
      "why": "",
      "answer": "Contrastive learning teaches a model which examples should have similar representations. Two views of the same picture are treated as a positive pair, while unrelated pictures provide negative examples in common contrastive methods. The network learns features that pull positives closer and push negatives apart. SimCLR uses strong image augmentations and many comparisons within a batch. MoCo maintains a queue of representations to provide additional comparisons. These methods are useful for learning from unlabeled images.",
      "sections": [
        {
          "title": "Positive and negative pairs",
          "text": "Two augmentations of one image form a typical positive pair; images from different examples can be negatives."
        },
        {
          "title": "Similarity objective",
          "text": "Increase similarity between matched views and reduce similarity to contrasting views, commonly with a softmax-based objective."
        },
        {
          "title": "MoCo",
          "text": "Momentum Contrast builds a dynamic dictionary/queue of representations and uses a momentum-updated key encoder."
        },
        {
          "title": "SimCLR vs MoCo",
          "text": "SimCLR emphasizes strong augmentations and a projection head but needs large batches for many negatives; MoCo uses a queue to avoid relying solely on batch size."
        },
        {
          "title": "Other approaches",
          "text": "The lecture also introduces BYOL, which learns visual representations without an explicit negative-sample requirement."
        }
      ],
      "formula": [],
      "example": "In a batch, two random crops of the same dog are positives; a crop of an unrelated bicycle may be treated as a negative.",
      "diagram": "matching",
      "source_part": 2,
      "source": {
        "filename": "DL4CV_Week12_Part02.pdf",
        "label": "Uploaded lecture slides",
        "slides": 0
      },
      "id": "w12-contrastive-learning",
      "optional": false,
      "supplement": false,
      "pending": false,
      "readable_revision": true
    }
  },
  {
    "index": 56,
    "lesson": {
      "week": 12,
      "part": 3,
      "title": "Vision-Language Models",
      "why": "",
      "answer": "Vision-language models connect what a computer sees with what people say or ask. An image encoder extracts visual information, while a language component works with captions or questions. This makes tasks such as describing a picture, answering a question about an image or holding a conversation about visual content possible. The important challenge is aligning words with the correct visual regions or objects, rather than generating text that is unrelated to the picture.",
      "sections": [
        {
          "title": "Image captioning",
          "text": "Encode image features and use a sequence decoder to generate a sentence; spatial attention can highlight relevant image regions as each word is produced."
        },
        {
          "title": "Visual question answering",
          "text": "The model receives both an image and a natural-language question and produces an answer grounded in the image."
        },
        {
          "title": "Visual dialogue",
          "text": "The model responds to questions about an image across several turns, using image context and earlier conversation content."
        },
        {
          "title": "Source limit",
          "text": "These source lectures address vision-and-language tasks rather than a dedicated CLIP/BLIP/VLM survey."
        }
      ],
      "formula": [],
      "example": "Given a photo of a kitchen and “What is on the table?”, a VQA system combines the question with image features to answer “a cup,” if one is visible.",
      "diagram": "pipeline",
      "source_part": 3,
      "source": {
        "filename": "DL4CV_Week09_Part02.pdf, DL4CV_Week09_Part03.pdf",
        "label": "Uploaded lecture slides",
        "slides": 0
      },
      "id": "w12-vision-language-models",
      "optional": false,
      "supplement": false,
      "pending": false,
      "readable_revision": true
    }
  },
  {
    "index": 57,
    "lesson": {
      "week": 12,
      "part": 4,
      "title": "CLIP, BLIP, BLIP-2",
      "why": "",
      "answer": "CLIP, BLIP and BLIP-2 all connect images with text, but they serve somewhat different purposes. CLIP learns to place matching pictures and captions near each other in a shared representation space, which helps zero-shot recognition. BLIP combines visual understanding with text generation such as captioning. BLIP-2 connects a pretrained image encoder to a pretrained language model through a compact bridging module. The easiest exam comparison is alignment for CLIP, understanding and generation for BLIP, and efficient bridging for BLIP-2.",
      "sections": [
        {
          "title": "CLIP (2021)",
          "text": "Trains an image encoder and a text encoder with contrastive learning so matching image–caption pairs have similar embeddings. This supports zero-shot image classification using textual class descriptions."
        },
        {
          "title": "BLIP (2022)",
          "text": "Combines vision-language understanding and language generation. Its captioning-and-filtering approach improves training from noisy web image–text pairs."
        },
        {
          "title": "BLIP-2 (2023)",
          "text": "Connects a frozen image encoder to a frozen large language model using a lightweight Querying Transformer (Q-Former), reducing the need for expensive end-to-end pretraining."
        },
        {
          "title": "Comparison",
          "text": "CLIP is centered on image–text alignment; BLIP supports understanding and generation; BLIP-2 bridges a visual encoder and a frozen LLM to generate language grounded in images."
        }
      ],
      "formula": [],
      "example": "An image of a bicycle: CLIP can compare the image with candidate class names; BLIP can generate a caption; BLIP-2 can answer a question about the picture.",
      "diagram": "clip",
      "source_part": 4,
      "source": {
        "filename": "External research references (not included in uploaded lecture PDFs)",
        "label": "External reference",
        "slides": 0,
        "references": [
          [
            "CLIP original paper",
            "https://arxiv.org/abs/2103.00020"
          ],
          [
            "BLIP original paper (ICML 2022)",
            "https://proceedings.mlr.press/v162/li22n.html"
          ],
          [
            "BLIP-2 original paper (ICML 2023)",
            "https://proceedings.mlr.press/v202/li23q.html"
          ]
        ]
      },
      "id": "w12-clip-blip-blip-2",
      "optional": false,
      "supplement": false,
      "pending": false,
      "external_source": true,
      "readable_revision": true
    }
  },
  {
    "index": 58,
    "lesson": {
      "week": 12,
      "part": 5,
      "title": "Code Walkthroughs",
      "why": "",
      "answer": "A self-supervised vision-language or contrastive workflow begins by preparing suitable views or image–text pairs. Encoders convert the inputs into feature vectors. A similarity measure compares related and unrelated pairs, and a contrastive loss adjusts the model to make correct pairs more similar. The final representations can then be tested on classification or retrieval tasks. In the exam, describe the data flow and purpose of similarity learning rather than the details of a software library.",
      "sections": [
        {
          "title": "Prepare two views",
          "text": "Apply independently sampled augmentations to each input image."
        },
        {
          "title": "Encode",
          "text": "Generate feature embeddings, optionally through a projection head."
        },
        {
          "title": "Compare and optimize",
          "text": "Compute contrastive similarities and use the loss to update network parameters; evaluate features by transferring them to a downstream recognition task."
        }
      ],
      "formula": [],
      "example": "",
      "diagram": "matching",
      "source_part": 5,
      "source": {
        "filename": "DL4CV_Week12_Part02.pdf",
        "label": "Uploaded lecture slides",
        "slides": 0
      },
      "id": "w12-code-walkthroughs",
      "optional": false,
      "supplement": false,
      "pending": false,
      "readable_revision": true
    }
  },
  {
    "index": 59,
    "lesson": {
      "week": 12,
      "part": 6,
      "title": "Course Conclusion",
      "why": "",
      "answer": "Computer vision progresses from understanding simple pixel changes to recognizing objects, motion and meaningful relationships. Early topics explain how images are formed and how features such as edges and corners are found. CNNs learn useful features automatically, while recurrent networks and attention handle sequences and relationships. Generative models create new visual data, and vision-language models connect pictures with words. The course shows how these techniques build on one another to solve different visual problems.",
      "sections": [
        {
          "title": "Classical foundations",
          "text": "Images are measured visual signals; filtering, edges, corners and descriptors provide geometric and appearance cues."
        },
        {
          "title": "Learning visual representations",
          "text": "CNNs and recurrent/attention-based models learn features and capture spatial or temporal relationships."
        },
        {
          "title": "New directions",
          "text": "Generative methods synthesize visual content, while reduced supervision and efficient model design extend where vision systems can be used."
        }
      ],
      "formula": [],
      "example": "",
      "diagram": "pipeline",
      "source_part": 6,
      "source": {
        "filename": "DL4CV_Week12_Part06.pdf",
        "label": "Uploaded lecture slides",
        "slides": 0
      },
      "id": "w12-course-conclusion",
      "optional": false,
      "supplement": false,
      "pending": false,
      "readable_revision": true
    }
  }
];
