/* src/grades/books.js — روابط الكتب المدرسية العُمانية الأصلية (نسخ Google Drive المنشورة على oman-school.com، ورمز يبدأ بـ @ = كتاب تفاعلي على ict.moe.gov.om)
   يستخدمها زر «افتح الكتاب» في صفحة الدرس (grades.js → bookBtns). لا يُخزَّن أي محتوى من الكتب داخل التطبيق.
   الصيغة المضغوطة: <الصف>/<المادة>:<الفصل>=<رمز>.<معرّف Drive>,...;<الفصل>=...
   الرمز = [بادئة مادة فرعية اختيارية] + نوع الكتاب + [رقم تكرار اختياري].
   جُمعت الروابط في 2026-12 من صفحات «تصفح كتاب …» لكل صف وفصل ومادة. */
(() => {
  'use strict';
  const RAW = `1/arabic:1=1.13jHf5s_wmiwYtbO6G5xbplt_1n55LdiX;2=1.185aCpYiljfFCQswh0_2Q-xNx2evGdBB-,2.18WTVW4ehpzoMYSZeixDRhmmpLXIRBzeG,12.102oePTuS9y56ype3P9uQHR4wgzxk6sNh
1/english:1=s.1_MKrIkgewdSe8CkVpCUfAwoYbKrmPKyH,n.1NnBwR1xKWRXzaP-bKoeup6z6PdWggFpZ;2=n.1N30pGu6ERMmGCfrIifetSGosUtp3ERWL,s.11oN_HyJRyYRNUJc5u5CnrX2YmDo5ix96,s2.1CoxUbouhdStyTChT6-0eLhY7pm2GGl28
1/ict:1=s.1vEXdgAI8LlOZWfGHSb8KJEzLVpt6ibTv;2=s.1x32c6xYWfsU4Nw0qU1OvYLfLjGvXhzWK
1/identity:1=s.1QhGMbUCH7f1yuTAc2PTK_Gpm23SH3wbA;2=s.1EHr1Y7LILW9LEoUA_poin6s_Oe51gJ7O
1/islamic:1=1.15Qvm3TA_gKW9u3sAauwtL8nX5rnPOhuP,2.1niiX95kxiIm5jISmyRC5DjhIkPn7b3lC;2=1.1ZuascbMbdj246oB9mUIu09px-2TNTVPo,2.1xI48eujwoywHXAtJix2mO91GR8oWgqox
1/math:1=h.1bfVwtuCLBXr614XlDpbVP0MZ0ZmHt8_k,s.1JUjc0s2_d9NgZxZcCv5X_Bps42qmyE3k,n.1NjQz_UldvtBHspxw0oQ_Tw7xbX6e_VWx;2=n.13qXSdXRTGLmn53a71BNP0McbjEF91NRk,s.1RvXchkKN4qKCPo4buaAKJ9SQPnefPvNk
1/science:1=s.1MimvxXJddohLqt2ZHMPjeWl3duBEIFdO,n.1g8lNe1dle__VMh_l6AHeH_V2eNfBvm5W;2=s.1quEmlyyLdrTJZptXc8sPHoqt0tUY94LA,n.1QEU4muadIVQvf7zXqpazYFtpVCLNqCw5
2/arabic:1=2.1F49hNai8HckpCFS_b6Y_e7hHh1Iyl2KV,1.1kLqJX8zid5s8ZuC4XwnXCiLpudX4bmAt;2=2.14a21i9VGixoIJKYu5vCquDXYLqwoGdlG,1.1yTpAW5hROIML6YGxioD22V4YPNcdnFu1
2/english:1=s.1qm4sOKFFcKtBvWdS9xa5lZitFKvVB8ot,s2.19LfG5KYF9std4sin0lrtn4HQ7daAuao5,n.1dRnXXdljub8lx3En7Gnwheraotk0Rzso;2=s.1lPgiMxT9e0xU1TVKhX9uMXbx1AaT_HkH,s2.1kdESKacJdW-V5THVEK6KEeGso5ixPEyK,n.14vHeez_CL4tI_el2LuvHJ23yG1yZpr0S
2/ict:1=s.1SflAGls-_WGQNuxH6FNqKNtP-V7YIUH7;2=s.1nOvOmJhcHShVXTsCqvhksSrzmgnuUnvf
2/identity:1=s.1uf9y0erY_5Wla55kW-XIyny-mfD-PPXN;2=s.10qeqBtTVqGMh2fAPXoQOSRTaCPT4a9nQ
2/islamic:1=2.1ueDhU-4HJeWLMR-BgyHUGH0fJADH67xF,1.1rLLynggU11BeVv59-4NpZ530TTdknE_G;2=1.1gDW9R6EWBlDNKDENL2R8CZ89mDhJhoY_
2/math:1=s.1WZFTM3bvH24zE3kFIRpKlB9AYK5AqraZ,n.1-lXK0N9GKrSWCRUMWgyRJnK-a7XE6cnb;2=s.11W9nsyHQ_4Vf349TlAQs2UKpZBRlMv6f,n.1rceIXdRhCESVFCIWJUC8uyfWNsYr6AY_
2/science:1=n.1WK3kjJXTDO8K9l69DuNnYd-rGCX89-uj,s.1qeuoYVq3LiQZdnp98mP2nXUXU568X3HD;2=n.12aksVz2n410XlplDI_Ymn6L1_0epyVoi,s.1xC_voX0-THEr3-4K6_0OPkkPtCBgdHFd
3/arabic:1=2.1wmeJHcvXZAP03N0m0Xi4F7_riiyuGrSs,1.1huz1wOSG1NShHkcEkjSuqCgX51sLJ0a4;2=1.1B9r_Z5AjhalgB4jt726GmCbDptj-zEpY,2.12psqnmGhFGvQqNvv-shI5MY_z6kjPYOl
3/english:1=s.1dBPbVKNeMi2TsFiaRBMMialyf5XmIE6x,n.1kx5G1gXUpwBhKh_vqR7LRXM64QV-ESnO;2=s.1XIaQl62Y68e8NbG2m0lw1ysJb9_D-ExE,n.1-DSaIYMm2f_8ICDsRy_WcOepy8ipQfSI
3/ict:1=s.1Pa-xLy9OzKgFWeOyhnjQcwt-J6tsxVmn;2=s.1cPQC07YdJx0IVLdrG1RrMUCPUAUdFgQm
3/identity:1=s.1RBw2s61J-weFh15cc0WNN1CwLXHdFjGR;2=s.1zranOa2-BHuhnsyBx13rAHbJFOdOtvXN
3/islamic:2=1.1WWEmDjeAbDM_gflPVuyR72jHLYBcevcw,2.1zUiOssb16E5IBu7RPPnMhdAWTheBZnhk
3/math:1=s.1gwUtfEYMp_AorWGqQh0vNAmeTW2Av4cE;2=s.1afq7pIqsUXKys9BbqojHUgVWwNqKwPzS
3/science:1=s.1YGWT_-Id5PxeaQeCDs04mJ7tCRFgqKV4,n.1_cYS7ERBN02C4ZvPUJG8v-SvgHPtw6gm;2=s.1OlODXNcFZMDIcsyM33LZ-85Qitt7tG0u,n.1bc8L2Q5_LmqCVdY0c98kh8GZrnzOjrPF
4/arabic:1=1.17zjFp86W_7WhWI8mH4n-ddBLoad6ML3-,2.1ZF809qEPG85sZmFlKDgzBgkzLQ1qsp2p;2=2.1jAeeTz5yecZMBANEXrfJyeABdfOWTpl_
4/english:1=s.1eyouC_ySnfuOP1xYI8xc0pyT9dO770IU,n.1YtsDaPCw3FOMxzqganhGfP4kc7g0n3F0;2=s.1PFcfO2A9C0iJXWBZkday7mm-mv20lnTU,n.1fw-Z95h6y88ckuUQaV3pjXl2omKYaPfY
4/ict:2=s.1UdV69rExzcUVnRFCm8wVGMMm5PflsX30
4/identity:1=s.15yi6aZXa8uK9KqzV7G7CjxpyU2UAEdBC;2=s.10S_dNQoVjOefu8DH2JcWPk2l_Gi9x2x3
4/islamic:1=1.1Fp9YtiXtM1GDf5SwEdHZgmblnOc2LIld,2.1SoFPkjQ6Ax_ot_aAyZespqLMPQsSmlOg;2=1.1VJpLF7ABA1KV6Kn6-23sZvtCxR1BD5fe,2.1icZ68TCuAjhd0BC-AvClPhrDUvHROl6Z
4/math:1=s.1ii-XNjey957cOAezHft-2zYlYLpSHIuL,n.1apqC9YCgkBDPv0JTGwG3T9AE-zuEvCde;2=s.1uLYOzqIa8KhKi6sCDAfKprwK7m4EOBi2,n.1yai_ak0NZZS_TEzhPCyODhp-4MyJ0pEl
4/science:1=n.1571QxGiT_IL44tqV5C5TMwT7ZwiY2XNQ;2=s.1NVmT31UoIXz29gscok3N1mQ5btpiGP-o,n.11dBhWd9ZMlS2yzvFMU1yrWieJGnyR0KJ
5/arabic:2=s.1wRK-YOAckJlCkpKUpP3NuZvqHsn8EziV
5/english:1=s.1bBMWdejNwdkoNV6UGaj0RL9jq0IZ6Ogz,n.14A6ZBodrecIPwoO-8y7ZjxNNcZbblKW5;2=s.1foeCuALwHTeNHrlA9WIAE7pahOGHjfRr,n.1YGDnDNd2m2VX6cWDWysovv8VNtiX7bfP
5/ict:1=s.1BoEPSSufPY2QDP7AbJIPQhkINBtdj5I2;2=s.13xn5-cYO6rZ48yVNg3fMd1Ul3QdeUIDE
5/islamic:1=s.15GBVZI1tKYEsOtTSz3xGssDz4usT_Z7q;2=s.1V3e606wrtypuvdirnN5Mer5h-dTtqG12
5/math:1=s.1VZcDpVfcX8flVDWl1cMttmVxZKVX_8mL,n.1aVexZX7HLfooHdX2igWhNgv03w2fzbKa;2=s.1E1TGQjHmY-knyRfe4VulGZOeOV1GBEEY,n.1rLm-b3kuNs5llAhru9Xu-TwxuQzn9D3l
5/science:1=s.1lZjeA24cuK-aen3zQx1zbIyi9wau1VwY,n.1t3exWihVGs12vxZxi4dsotf8EbTQcHWL;2=n.1ge6LgCSRXxkV2n67gwyFstHXwrPEmkgA
5/social:1=s.10gRrkSEn_nOmT6luoJNFaHp_SfRhmvpS;2=s.135CDd80fp61b5ocAHAENLU7QMZodamHK
6/arabic:1=s.11CV56skyLxYxJoHGrODEBiuDrXubpsTo;2=s.1BJh9gX6ydy_XslyTsENBBUkbCUyKaSg1
6/english:1=n.1rk3uPn9aR8PgYnvIvb2ibK54jbKUBbSY,s.1W1Gh5BCpX9Ida9UT-NaJUYb1uHaa5Ol3;2=s.1UrSInlv6FQG2rCRkIcWOoV1NDIMnzWDv,n.1m-WEmrlO5-NHMkoUkDWmoLRD-O6Xmp93
6/ict:2=s.1zYtBSM6HpnlDDZDXU1bBNvSk1DBGvPNt
6/islamic:1=s.1N1-hM6_J_htRt7uuJ_C-JWdbvnR_AXTE;2=s.1CYjbelTZ80dVDaPlP8T4-kQqnnBPjquw
6/life_skills:1=s.1n_rMMAwJW20ki-4WSyJDvfPtqIz6BCol;2=s.1n_rMMAwJW20ki-4WSyJDvfPtqIz6BCol
6/math:1=s.1NcqnFYlXIZZNjOOGczyZctVUI03jk5Ep,n.1RE8PhFudF5vJXH7oQnshAhhstx6MCFFv;2=n.1bLB4Gh1ydDFzL_5XRZ2VSfaYG49LvsKQ,s.1sp54DFjJNi_d6X2znJuhrfAUtKb-VpZB
6/science:1=n.1j1kIiDB6kkzXwFAJGsfNEC2Kwb19Rqc6,s.1wWdUc0Tm3Q6t1muWbsh__SnQ37Dmmf_3;2=s.1r62fzKUhqPRIli4fE2Y8vsQBbsFmH3o2,n.18hCr8_QMUxhXMCPnS_ogI3QQ6Ri_my3K
6/social:1=s.1KPSub1MXnI-A1-eKouwVAL9ZtZuSOPCV;2=s.133imUFeAK_GlSodLORXUIEx8CCld1JBi
7/arabic:1=s.1BulYqyOXwBm0-46SpOtoYcRRKKbvMaQu;2=s.1JF3dpCGh9vk4YJEzF_oQaPv7vdfQBGm9
7/english:1=n.19_zRxWiSDGxzGmnL7CWkxH_n_I46L2f_,s.1QacfrZcIABydiSbD1Vm9JnuFT2oSIQql;2=s.1bo-nHybZdaI63-1-zfhW95fRlQlFlrwf,n.1sPfImD7WpYKqP8JHjOXA1Rf6O3-Yefdd
7/ict:1=s.17mgQKwT5GiNHGv4FH2n81pPFX8iE2N4B;2=s.18UOxVW2n4LbzVXzG2jPpyShF_bqS0MFK
7/islamic:1=s.13lcsTfwDgVZ__UsmY8VqxKlD_drD_7kq;2=s.169Lqmip1DAESBtWyCqwLLhpZ7TXhrzDv
7/life_skills:1=s.1sjtOghAvKxPZlv7ih6AycgJQD4Tbm0Jh;2=s.1sjtOghAvKxPZlv7ih6AycgJQD4Tbm0Jh
7/math:1=s.1EoIS5nDXkZDdm5giUQd0m3heYw9bmG4y,n.1SWu7KmNQo7samOgB_Z4JUysH-EkPgBnc;2=n.1lBm1DsKLFjDMm-koFt4eGotc1pTKeRia,s.1tVQ3c6i34tOUlOiuCh53hJLteioNRYRO
7/science:1=s.1QI-f7_JRxrvnnsGs3ntxfVw2Tbd6o24X,n.1LhmWJwxWDzrZJr_7sAa9QUgHRjVaDppe;2=s.1KXoMYCCZq3BfcyG8S6BLZGcejAakXQpo,n.16EmiKFoqGOq3hi4bRRvJyGRJtFgm5Jfe
7/social:1=s.1DZk5YF3XIqyWcpPUTW5vKTDyQqITAowk;2=s.1Q6E9payXStJqEl6tEgCa9tVBEBtKok41
8/arabic:1=s.1_SokYzurV_dOJR_pbw_d28MJRfEa3ZhU;2=s.1NEK3SDbEmkoFgsLpRAxzcWD_2V0emSZP
8/english:1=s.17wSzu2VZPO8RXiAAriFSzdtsTayefTPv,n.1w5W1ztWcsElYUMo9PLctqn6AcF0rHXAD;2=s.1zo0EGVkUKRiQSb7-_JrvxlSHRXOG1ppC,n.1Uj0SGeQerKpW3-LOjFL-KzhUnoH0yIZd
8/ict:1=s.1KJbgUI7UUzkTI8C9UIoo9UbR9SN1WF8L;2=s.1EO53yHxWT3nYM0ZiUJOkTQE76VQwZG0D
8/islamic:1=s.18v5rrXbmbGd_IemPFP-sAZaTE103bJkK;2=s.1kbJLjXugdqbNjHZpCSp5W4Xat2rqCi5A
8/math:1=s.1uf53fWopzTYjOG1jA-OEo5kdwu4x2-t9,n.1jWSmnOQK_zrv71szWqf8e9ZdpOJ2Y68y;2=s.11XVr2pCErQodfCzCAzqhPcbQCAuePfMS,n.1aLPn6G-VFkERbPSVfnm8PpTXhOGJlq0O
8/science:1=s.1I7uwl5Le4ys6HSwSl2-L-baOAP0_41s5,n.1ZABkMJrg5eub66R1D64aSVoXn4lWgYCN;2=s.1BC_xDb8pef0QcWyi0YfGiKSqx4mFJ1tB,n.1i_p8ycubtsfTp5SrBzN6zticT0FjyMXC
8/social:1=s.11gpjrzFJZAhttSqn-crZG3NwHsOizJfx;2=s.1bAQ0ZENp8UKOj5vsJfMlCfesAMj7qR8c
9/arabic:1=s.1lHOvBFnKHDYqGJ1pXQCTCirdGPOpvuh7;2=s.1zOV-2kStY57YcdS5kQPXMVWIlRP_oWMN
9/english:1=s.1yFRwZInyHJIHckylzzcn8VXVbcB1cG6E,n.1K7MksvgP76L2b_F6PlmDjkQduL1awidh;2=n.1zsjB0c0FF2LGu8zba4RrM348hDfItA3z
9/ict:1=s.1fgYJdNSJux3sEVLGMDxqQ_wmrf1721m3;2=s.1RjO0MJEt0g06Nk3nZpDNM0SJ-grVjN9v
9/islamic:1=s.10UNVLyPqUjslsO2k5J018mgxNCZBsnyO;2=s.1luGNFobeiW7KcDYhj7lf94tTiochPiS4
9/life_skills:1=s.1DNLUlCwHRTSXNGftsm6FemruSpqxdCai
9/math:1=s.19EEQivRWiDnstm2yqN_GrCu4jhDBbaC0,n.197TDsIIbkhG61i68JSY1Hv-ZQYfP20Tx;2=s.1VMCw3IMoYeMUjC3AIGRnXMyNDJYxi9TB,n.1CH_Nnb4nzWhZEPfWx7O90FTAHAjlNGgf
9/science:1=Bs.1HYlcrlJ2lUDWZMGaDDSjZzuRZsBJg29X,Bn.1vvDvHiQaPioSAC648QeQr8V4uXzAh6_1,Cs.1Z6091SNmHhLCG0HQSQwglPFNcNUGwLmH,Cn.1jzOsSXcikwO4qPKVMNM6epbbIWCVgHr3,Ps.1C7CY0AeFj7wjOewoordvuJiO63w-zYME,Pn.1QzQX7BUkxI_slor-zKWlEX1XDyUKSHiW;2=Bs.1QKf9s672cF3ZnRsr80f8mGChT1SMJKm0,Bn.1nzeIGc_XqSCR3e46PXcMIkuApQfYxpLS,Cs.1YS9eSwA15VRaMBeuu4-k_J06Dih16xLn,Cn.1zblHLjBq5qryPybIncKmfCb5ZTzlPITX,Ps.1XeAjarlrVa5nFqeA7P6iAVPWqwYjsoXd,Pn.171FpADO1bcOH80-OkSzO6VDEmcbaIEyy
9/social:1=s.1OU7BBJYx1PPwuRuOPeINR3gxYRY8d31S,s2.1h8pTndmIdD2sUlLpOG9Me6tJnuMu7OeT
10/arabic:1=s.1SRlnwSVZD37LzI_DZjUCNAm4zpI7BAdc;2=s.1oE1ZnWbIlbSTJBTqoMxCA6wIkoWvkTbU
10/english:1=s.1oP3TSmyNE_V6J1FXvZeA-WlIN53fuyKd,n.1fVQNEQvRAdQ-7sfTwukXKpXgxUxqc0tt;2=s.1vHea4C7IZimtHf6n1C-PEZqDceSoBAfO,n.1UZYdy8G2LUTTvB9LJxzOG-MPnHewB_ki
10/ict:1=s.1QAjMW9_ujCbmZiXjugq1tu5cBTaItGmH;2=s.1sQ9I3awMtz9N3BLVi_31x8-1LcYxMMvy
10/islamic:1=s.1tvfMznV8hbcg58WJ_sr_KeRyD0BuwnXX;2=s.1fFU5-LFsQteyIgYxeBU6DytdGUMUVaZv
10/life_skills:1=s.1Bcs22aosT9Dhd-2jwLOGHsIsewcOJ-UZ,n.1em-1tOgFbj2XphRHC-fZwDGjqlzxdVzK;2=s.1Bcs22aosT9Dhd-2jwLOGHsIsewcOJ-UZ,n.1em-1tOgFbj2XphRHC-fZwDGjqlzxdVzK
10/math:2=s.1wd4TsurY2yF29C-gb222cms4LAXkztHF,n.12Gq7sRU-I0noWAPnFgfi81Kk3fBjqo6l
10/science:1=Bs.12YX9XC2fKcI_Vs5liJecunPKDytM7n_E,Bn.1471MZQ2dDOXjgVw8GTflLStyAd3UeU2b,Cs.1myHjTLVZWBRyWsFOQLwbDCPr7kE0T3HR,Cn.1ec52g7_wqYm_u9dCgI5E9Q7Fo5Yo_OhD,Ps.17j3pjOP2IxDMZ1GiOsnYNsHUX81ax06R,Pn.16g-DF4FIxFh-XX-W3W7Pyk-lwvNr3GdM;2=Bs.18PVMEbFU0fVT2Dspaf9W92-8BxIGoOLv,Bn.1Td_vXs-ZKe13mySv9GVwD82vaGExOEuV,Cs.1k-qx7GUUo-kICFBjXfg4zl3xznPgbS1o,Ps.1qaBD_KkQDtjHUVzLr1yFUL_xqU5dPqnV,Pn.1WbiEbvO8XZ53chOArjSAAPrU5xAXX6vk
10/social:1=s.1aedDYdXhth9OBsyo-Qhfl_e6DJj3MqEV;2=s.1Sx8hmoYrNZGHIkrP9iVfWM_9GwxAMQnu
11/arabic:1=m.1pQ1Qnaz6wzqT9XChg-PiUw2U8yysAxpk,o.1t41rybfjwK5m5fuKnMtWGzjIgkrhI2vh;2=m.1pQ1Qnaz6wzqT9XChg-PiUw2U8yysAxpk,o.1qW5cS_iNDE4mhehvTRo_uN4OM_pGB-L6
11/biology:1=s.1CyYRAe9NzWZZXzawcGiYpsqC1r5BXh4h,x.1GmpMiZVMDAHwEbV84JUJzfL9xFtNl0Gz;2=s.18MVg7KYQp3X8WfTRyfog8a7SM3ND4PR6,x.15sAe1GbYH0hg6ybyDTfqhtqP3EkiHtPJ
11/chemistry:1=s.1ytr27MJOCrGrNnovP73HcgF0Odch_WX1,x.1xl8HKAGMh-BU4kzrGNvzgem40AscmZjD;2=s.1HdsbzO9q3FAC1kCXu0KO836xLU8BgUm4,x.1J0r50zZ7cih31FkpYBl2dAYx5fuhZkHb
11/english:1=s.1_T5E9f9FuRPnG5SNEZdmVd1ItkIRmDU2,s2.1U4MdrkHBhFXFPh6nRSlEFaWvDs_6L0q-,n.1SL_CBPwM_eo-hSv7oMN0UOjMPMdLbc85,n2.15s6xM9mqBRC9O25DEA3Ys1zwXsaiUWkv;2=s.1vRoENdJ6CEAZ_ifsgC_zEQY2h3X5QTK4,s2.1_T5E9f9FuRPnG5SNEZdmVd1ItkIRmDU2,n.10HxlJuJyd5R0wa87GqXzJ6WhaXUlp8kw,n2.15s6xM9mqBRC9O25DEA3Ys1zwXsaiUWkv
11/env_science:1=s.1t3j27Xh8RZPHcd4I5URV-TV5Xd62VvQ7,x.1Yl_Tfe5gF5rQ3tIooZMZyNkR8X86PO5L;2=s.1DJ2qN4MiCY1Re-ZLmXCnVrtGd_31xOEN,x.1d5mgOrCBG_kmaIeKocknLCsNDTAjGHmA
11/ict:1=s.1zHk85SQB7qVhwTvTv9K5ZCQjeUrDpvR5;2=s.1v8iE5H7OA-QZ9DpwD8ZfylEcc_LcJWwh
11/islamic:1=s.1hiK6HmUVxvVdd0r07SZFPsDTpn0--Xev;2=s.109Ocm4AuaMB_ZBkTfD-uJima2DmDTSVo
11/math:1=s.183z-IVjdp9xG13t6BNmzhs41S3TRpoLd,n.1nD26sxI-z1C6lLtftCEgyunJtCse_bLn;2=s.1OIjKvJcLAg6KyepfouqN5plxqEz_eJIK,n.12rMj2Qy0_htX9Cr4_b-hiZcTISf8KGRz
11/math_basic:1=s.1WrBBiY562V52mD_1vFLOBfVX7urGe23M,n.1DMVqGWqbHQu-hVx-HIDaGgGf4NmN2ZUx;2=s.11DgSWKejko71JKlt8Xok2QGlQ2ZfStiW,n.1lelOvGifEklnl6l9U4IbfyyLP-yw4J22
11/physics:1=s.1efAqNknkgyTSXvCrNuWGAu90HbVMVGl0,x.1EUUKKeh34f33oa6TAwpk4cO9Jw_lAJTV;2=s.1JKwNFRSYLK84MEaqSa0OhGuaY0ztCHxj,x.1x2lRLeqna_Ejaal57n6s_BIUt2X3UIO3
11/social:1=Ws.1sgm7NLktdF3GylZ_T8LK6lWPWRRQle0m,Gs.1JzC3msxR30EnRF3NsWToMHctCh6KNduj,Hs.11t9GceaESucLoOBAPxEtWGFH_sw0oJ-p;2=Ws.1sgm7NLktdF3GylZ_T8LK6lWPWRRQle0m,Gs.1JzC3msxR30EnRF3NsWToMHctCh6KNduj,Hs.11t9GceaESucLoOBAPxEtWGFH_sw0oJ-p
12/arabic:1=m.11Ffd-wcR8341YwaNAcKMR3aKMYEnVQrI,o.12JdCwTEquw3qJl2Ckuepsjyw7pvrG2Xv;2=m.11Ffd-wcR8341YwaNAcKMR3aKMYEnVQrI,o.1yr-44L2YDrtaigzqPSXsVR48xS5kmTZs
12/biology:1=s.1x5HyKkxf8Am7Ju3ful0NXGLbsWotKVXZ,x.1tpkY186CMSsMu9ivdoRLg7TXKPuZJIgx;2=s.1-s-lo5UBHeY1HGFtZy0DPpqm67MUnw_I,x.1ApyrfDjcen1btm2bvauEb8iQSK6TBISz
12/chemistry:1=s.1EWiqb6475EN3t1ESMqDYJ2osDGetrLNT,x.1BTpRYl_1Td492ZsyW-yAbglk2_L0_Xuu;2=s.1y4w3S3CL-I_ImQwcq8QYSter2RlOR6i5,x.1DVwzc1qkbgcyVtPK9Acl7evLQ354hV5m
12/english:1=s.1_GXIo342-dSY-N8x6hqslIZMjbkOmNK1,n.1vvH2juI4le6OnQTpYReu70kQJ5qJd-yI,s2.1U4lKnliAUusY1mjR6zRb04rLLPqkKUPm,s3.1wNs2rfmboL0mOnl6zLCqcL7yS9NiAlZp;2=s.1_GXIo342-dSY-N8x6hqslIZMjbkOmNK1,n.1bTbh29pR8nrybgeZuEee4AaeWVY7ImvZ,n2.1vvH2juI4le6OnQTpYReu70kQJ5qJd-yI,s2.1z8iK9WuyvuxQo6BC_WbtDlw7BWRYgZgh
12/env_science:1=s.1FHjTnSekZ_qrj1YrkTe2Cwz6Vrt_tj32,x.1jQhJbCE9s-S1jAf2VRNN_3OlZSyzVE6K;2=s.@12/cls12_SciStd_P2,x.@12/cls12_SciAct_P2
12/geo_tech:1=s.@12/cls12_Social_It;2=s.@12/cls12_Social_It
12/ict:1=s.1D0zovtXqhlCAdNk2f3zkR0U8h0YFqq9-;2=s.13uRfSXnWJavZonK2jgY7AGopNKV19RRE
12/islamic:1=s.1kge3JuCUPAS4kpkpMVbS_7inD1IHnmEp;2=s.16017-eGSsRNqDnulxpU2kPty6nKcA39h
12/math:1=s.1sbaG3tx2TVXJ52Wx8SHs9OyvP8kGbqgH,n.1QwZN5mzKhK4yoN7nmwVE01qS6JhhNZI0;2=s.1gC_ZwWBqaTH250YYRrHnYVHdsahZ0fSB,n.1tJzG5LkBscT1SiqXW3xrw6JMCJMqA-yi
12/math_basic:1=s.11q4FhesqlQFLlJalxzXmbkvNXC29heOR,n.1BrZ--kxeiAh8-p9uQoUr1zQ3JV16dUAQ;2=s.1V430s9VwHD2lhDS_GUi9MpBC0Pk-u9x7,n.1dTh8YSu5TNm6g0W7Ll6-3_nKiPxEcc1R
12/physics:1=s.1mqdMCT1cNmfRXcu6hLceZuqnbVn2EdA3,x.1R3Jij6Mss6nsO4ygSnBNk75A4XQdgUoc;2=s.1u4oyhF4Sa0vxxXiPcqLe3s5_FUc_cEy4,x.1gQKQre2IkNY4k9nkxX_jJoDLe79aQmoJ
12/social:1=Ws.15BhO_OGWN4QkAkJvLLcyu3LgLYA6JUp0,As.1m6YLA_tKqZeWBuwz6BkZwDJfmBsQwbRX;2=Ws.15BhO_OGWN4QkAkJvLLcyu3LgLYA6JUp0,As.1m6YLA_tKqZeWBuwz6BkZwDJfmBsQwbRX`;
  const KIND = { s: 'كِتَابُ الطَّالِبِ', n: 'كِتَابُ النَّشَاطِ', x: 'كِتَابُ التَّجَارِبِ وَالْأَنْشِطَةِ', h: 'كِتَابُ التَّهْيِئَةِ', m: 'كِتَابُ الْمُفِيدِ', o: 'كِتَابُ الْمُؤْنِسِ', 1: 'الْجُزْءُ الْأَوَّلُ', 2: 'الْجُزْءُ الثَّانِي' };
  const PRE = { B: 'الْأَحْيَاءُ', C: 'الْكِيمْيَاءُ', P: 'الْفِيزْيَاءُ', W: 'هَذَا وَطَنِي', G: 'الْجُغْرَافْيَا الِاقْتِصَادِيَّةُ', H: 'الْحَضَارَةُ الْإِسْلَامِيَّةُ', A: 'الْعَالَمُ مِنْ حَوْلِي' };
  const NUM = ['', '', ' (نُسْخَةٌ ٢)', ' (نُسْخَةٌ ٣)'];
  const B = {};
  RAW.split('\n').forEach(line => {
    const [k, rest] = line.split(':');
    const [g, s] = k.split('/');
    const o = B['g' + g.padStart(2, '0') + '/' + s] = {};
    rest.split(';').forEach(part => {
      const [sem, list] = part.split('=');
      o[sem] = list.split(',').map(e => {
        const [c, id] = e.split('.');
        const m = c.match(/^([A-Z]?)([snxhmo12])(\d?)$/);
        const t = (m[1] ? PRE[m[1]] + ' — ' : '') + KIND[m[2]] + (NUM[+m[3]] || '');
        return { t, id };
      });
    });
  });
  window.GradeBooks = B;
})();
