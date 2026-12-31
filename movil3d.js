/*! three.js, Copyright 2010-2026 three.js authors, MIT License, https://threejs.org/license */
(function(e,t){var n=`.ip{--tinta:#000;--papel:#f2f2f7;--hoja:#fff;--gris:#6c6c72;--raya:#3c3c4326;--azul:#0062cc;--toque:#0000000d;--tira:0;--p:1;--curva:cubic-bezier(.2, .9, .25, 1);color:var(--tinta);transform-origin:0 0;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;letter-spacing:calc(-.022em * var(--p));-webkit-font-smoothing:antialiased;text-align:start;background:#000;font:400 17px/1.29 -apple-system,BlinkMacSystemFont,SF Pro Text,Inter,IBM Plex Sans Arabic,system-ui,Segoe UI,Roboto,Noto Sans,Ubuntu,Cantarell,Helvetica Neue,sans-serif;position:absolute;top:0;left:0;overflow:hidden}.ip[data-suya]{--p:.4}.ip[dir=rtl]{--p:0}.ip[data-oscuro]{--tinta:#fff;--papel:#000;--hoja:#1c1c1e;--gris:#98989f;--raya:#54545866;--azul:#3f9bff;--toque:#ffffff14}.ip *,.ip :before,.ip :after{box-sizing:border-box}.ip :-webkit-any(h2,h3,p,ol){font:inherit;letter-spacing:inherit;margin:0;padding:0}.ip :is(h2,h3,p,ol){font:inherit;letter-spacing:inherit;margin:0;padding:0}.ip button{-webkit-appearance:none;appearance:none;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer;text-align:inherit;touch-action:manipulation;background:0 0;border:0;margin:0;padding:0}.ip a{color:inherit;text-decoration:none}.ip img{max-width:none;display:block}.ip svg:not([width]){display:block}.ip :focus-visible{outline-offset:2px;outline:3px solid #1748d8;box-shadow:0 0 0 2px #fff}.ip :-webkit-any(.ip-rueda,.ip-ventana):focus-visible{box-shadow:none;outline:0}.ip :is(.ip-rueda,.ip-ventana):focus-visible{box-shadow:none;outline:0}.ip-fondo{width:100%;height:100%;position:absolute;top:0;bottom:0;left:0;right:0}.ip-velo{pointer-events:none;z-index:60;background:#000;position:absolute;top:0;bottom:0;left:0;right:0}.ip-niebla{opacity:var(--niebla,0);pointer-events:none;z-index:90;background:#eff2f8;position:absolute;top:0;bottom:0;left:0;right:0}.ip-arranque{place-content:center;justify-items:center;gap:58px;display:grid;position:absolute;top:0;bottom:0;left:0;right:0}.ip-arranque img{filter:brightness(0)invert();width:148px;animation:.5s both ip-sale}.ip-arranque i{background:#ffffff38;border-radius:9px;width:150px;height:5px;animation:.4s .5s both ip-sale;position:relative;overflow:hidden}.ip-arranque i:after{content:"";transform-origin:0;background:#fff;border-radius:9px;animation:1.35s cubic-bezier(.5,.1,.4,1) .6s both ip-carga;position:absolute;top:0;bottom:0;left:0;right:0}[dir=rtl] .ip-arranque i:after{transform-origin:100%}@keyframes ip-sale{0%{opacity:0}}@keyframes ip-carga{0%{transform:scaleX(0)}40%{transform:scaleX(.45)}60%{transform:scaleX(.52)}}.ip-estado{height:var(--arriba);z-index:40;pointer-events:none;color:#000;justify-content:space-between;align-items:center;padding:4px 34px 0;transition:opacity .3s,color .25s;display:flex;position:absolute;top:0;bottom:auto;left:0;right:0}.ip-estado[data-clara]{color:#fff}.ip-estado[data-oculta]{opacity:.4}.ip-estado b{text-align:center;min-width:66px;letter-spacing:calc(-.02em * var(--p));font-weight:600}.ip-estado span{justify-content:center;align-items:center;gap:6px;min-width:66px;display:flex}.ip-estado svg{fill:currentColor;width:auto;height:12.5px}.ip-estado .lucide{fill:none;width:15px;height:15px}.ip-estado .lucide-plane{fill:currentColor}.ip:not([data-isla]) .ip-estado{padding:0 22px 6px}.ip .ip-abre-centro{touch-action:none;top:0;width:38%;height:calc(var(--arriba) - 2px);z-index:41;position:absolute}.ip .ip-abre-centro:not(:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))){right:0}.ip .ip-abre-centro:not(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))){right:0}.ip .ip-abre-centro:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)){left:0}.ip .ip-abre-centro:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)){left:0}.ip-isla{color:#fff;z-index:70;width:126px;height:37px;transition:width .5s var(--curva), margin .5s var(--curva), height .5s var(--curva), border-radius .5s;background:#000;border-radius:40px;justify-content:space-between;align-items:center;margin-left:-63px;font-size:15px;font-weight:600;display:flex;position:absolute;top:11px;left:50%;overflow:hidden}.ip-isla[data-forma=suceso]{width:258px;margin-left:-129px;padding:0 16px;animation:.5s ip-brota}.ip-isla[data-forma=crono]{width:186px;margin-left:-93px}.ip-isla[data-forma=cara]{border-radius:40px;justify-content:center;gap:0;width:126px;height:126px}.ip-isla>:-webkit-any(b,span,em,svg){animation:.35s .12s both ip-entra}.ip-isla>:is(b,span,em,svg){animation:.35s .12s both ip-entra}.ip-isla em{color:#34c759;font-size:14px;font-style:normal}.ip-isla span{display:flex}.ip :-webkit-any(.ip-isla,.ip-pastilla) svg{width:20px;height:20px}.ip :is(.ip-isla,.ip-pastilla) svg{width:20px;height:20px}.ip [data-q=silencio]{color:#ff453a}.ip [data-q=linterna]{color:#ffd60a}.ip [data-q=carga]{color:#34c759}.ip-isla[data-forma=cara] svg{stroke-width:1.4px;width:66px;height:66px;position:absolute;top:30px;left:30px}.ip-isla .ip-verde{color:#34c759;stroke-width:2.4px;animation:.3s .1s both ip-entra}.ip-isla[data-forma=cara]:has(.ip-verde) .lucide-scan-face{animation:.25s both ip-va}.ip-gira{animation:1.1s infinite alternate ip-late}.ip-isla button{color:#ff9f0a;justify-content:space-between;align-items:center;width:100%;height:100%;padding:0 14px 0 12px;display:flex}.ip-isla button b{font-variant-numeric:tabular-nums;font-weight:600}.ip-muesca{z-index:71;width:174px;height:33px;margin-left:-87px;position:absolute;top:-1px;left:50%}.ip-pastilla{opacity:0;color:#fff;z-index:50;min-width:176px;height:48px;transition:.35s var(--curva);pointer-events:none;white-space:nowrap;background:#1c1c1eee;border-radius:40px;justify-content:center;align-items:center;gap:10px;padding:0 20px;font-size:15px;font-weight:600;display:flex;position:absolute;top:40px;left:50%;transform:translate(-50%,-14px)scale(.8)}.ip-pastilla[data-ver]{opacity:1;transform:translate(-50%,10px)}.ip-pastilla em{color:#34c759;font-style:normal}@keyframes ip-brota{40%{transform:scale(1.04,1.06)}}@keyframes ip-entra{0%{opacity:0;transform:scale(.6)}}@keyframes ip-va{to{opacity:0;transform:scale(.7)}}@keyframes ip-late{0%{opacity:.45}to{transform:scale(1.06)}}.ip-bloqueo{z-index:30;color:#fff;text-align:center;touch-action:none;transition:transform .5s var(--curva), opacity .35s .1s;cursor:grab;position:absolute;top:0;bottom:0;left:0;right:0;overflow:hidden}.ip-bloqueo[data-fuera]{opacity:0;pointer-events:none;transform:translateY(-104%)}.ip-sombra{background:linear-gradient(#0006,#0000 38% 66%,#0008);position:absolute;top:0;bottom:0;left:0;right:0}.ip-candado{top:calc(var(--arriba) + 8px);place-items:center;display:grid;position:absolute;left:0;right:0}.ip-candado svg{stroke-width:2.4px;width:24px;height:24px}.ip-fecha{text-shadow:0 1px 12px #0005;position:relative;margin-top:calc(var(--arriba) + 40px)!important;font-size:21px!important;font-weight:600!important}.ip-fecha:first-letter{text-transform:uppercase}.ip-hora{font-variant-numeric:lining-nums;text-shadow:0 2px 22px #0004;position:relative;letter-spacing:calc(-.045em * var(--p))!important;font-size:100px!important;font-weight:600!important;line-height:1!important}.ip .ip-aviso{text-align:start;-webkit-backdrop-filter:blur(24px)saturate(1.6);backdrop-filter:blur(24px)saturate(1.6);color:#000;animation:ip-llega .6s .35s var(--curva) both;background:#f4f4f8c9;border-radius:24px;align-items:center;gap:12px;padding:13px 14px;font-size:15px;line-height:1.3;display:flex;position:absolute;bottom:148px;left:12px;right:12px;box-shadow:0 8px 30px #0003}.ip-aviso b{justify-content:space-between;font-weight:600;display:flex}.ip-aviso small{color:#4b4b52;font-size:13px;font-weight:400}.ip-mini{border-radius:10px;flex:none;width:40px;height:40px;overflow:hidden}.ip-lados{justify-content:space-between;display:flex;position:absolute;bottom:54px;left:46px;right:46px}.ip .ip-lados button{-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);background:#0000005c;border-radius:50%;place-items:center;width:52px;height:52px;display:grid}.ip-lados svg{width:23px;height:23px}.ip .ip-lados button[aria-pressed=true]{color:#000;background:#fff}.ip .ip-desliza{text-shadow:0 1px 8px #0008;justify-items:center;gap:13px;padding:14px 0 9px;font-size:13.5px;font-weight:600;display:grid;position:absolute;bottom:0;left:0;right:0}.ip-desliza span{text-align:center;max-width:210px}.ip-desliza i{background:#fff;border-radius:5px;width:139px;height:5px}.ip-desliza i:not([data-calm]){animation:2.6s 1.4s infinite ip-sube}.ip-noche{pointer-events:none;background:#000000c4;animation:.5s both ip-sale;position:absolute;top:0;bottom:0;left:0;right:0}.ip-noche[data-negra]{background:#000}.ip-bloqueo[data-dormido] :-webkit-any(.ip-fecha,.ip-hora){z-index:2;text-shadow:none;color:#cfd3dc}.ip-bloqueo[data-dormido] :is(.ip-fecha,.ip-hora){z-index:2;text-shadow:none;color:#cfd3dc}.ip-bloqueo[data-dormido] :-webkit-any(.ip-candado,.ip-lados,.ip-desliza){opacity:0}.ip-bloqueo[data-dormido] :is(.ip-candado,.ip-lados,.ip-desliza){opacity:0}@keyframes ip-llega{0%{opacity:0;transform:translateY(26px)scale(.94)}}@keyframes ip-sube{0%,60%,to{transform:none}76%{transform:translateY(-9px)}}.ip-casa{color:#fff;transition:transform .45s var(--curva), filter .3s;position:absolute;top:0;bottom:0;left:0;right:0}.ip[data-app] .ip-casa{transform:scale(calc(.9 + var(--tira) * .1))}.ip[data-fase=bloqueado] .ip-casa,.ip[data-fase=dormido] .ip-casa{opacity:0;transition:none;transform:scale(1.14)}.ip[data-oscuro] .ip-casa:before{content:"";background:#00061a66;position:absolute;top:0;bottom:0;left:0;right:0}.ip-rejilla{left:0;right:0;top:calc(var(--arriba) + 10px);grid-template-columns:repeat(4,60px);justify-content:space-between;row-gap:19px;padding:0 calc(50% - 169px);display:grid;position:absolute}.ip .ip-app{justify-items:center;gap:5px;width:60px;display:grid;position:relative}.ip-icono{border-radius:13.8px;width:60px;height:60px;transition:filter .15s;display:block;overflow:hidden;box-shadow:0 1px 3px #0003}.ip-icono svg{width:100%;height:100%}.ip-app:active .ip-icono,.ip-widget:active .ip-w{filter:brightness(.72)}.ip-rotulo{white-space:nowrap;letter-spacing:calc(-.01em * var(--p));text-shadow:0 1px 5px #0007;text-align:center;font-size:12px;font-weight:500;line-height:15px}.ip .ip-widget{grid-column:span 2;gap:5px;width:158px;display:grid}.ip-widget:nth-child(2){justify-self:end}.ip-w{color:#000;background:#fff;border-radius:23px;transition:filter .15s;display:block;position:relative;overflow:hidden;box-shadow:0 2px 10px #0002}.ip-w1,.ip-w2{height:158px}.ip-w1{background:var(--c)}.ip-w1 img{width:150%;position:absolute;top:-4%;left:-25%}.ip-w1>span{color:#fff;background:linear-gradient(#0000,#000b);padding:26px 14px 12px;line-height:1.18;position:absolute;top:auto;bottom:0;left:0;right:0}.ip-w1 b{font-size:18px;font-weight:700;display:block}.ip-w1 small{font-size:13px;font-weight:500}.ip-w2{background:#fff;padding:14px}.ip-w2 svg{width:66px}.ip-aro{fill:none;stroke:#d9dbe2;stroke-width:7px;stroke-linecap:round}.ip-lleno{stroke:#34c759}.ip-w2 path{fill:#34c759}.ip-w2>span{line-height:1.16;position:absolute;bottom:12px;left:14px;right:14px}.ip-w2 b{letter-spacing:calc(-.03em * var(--p));font-size:20px;font-weight:700;display:block}.ip-w2 small{color:#5a5a61;font-size:12.5px}.ip .ip-w3{background:#ffffffe8;justify-content:space-between;align-items:center;gap:10px;width:338px;padding:15px 14px 15px 17px;display:flex;position:absolute;bottom:121px;left:calc(50% - 169px)}.ip-w3 span{min-width:0;line-height:1.2;display:grid}.ip-w3 small{color:#5a5a61;font-size:13px}.ip-w3 b{letter-spacing:calc(-.035em * var(--p));margin:1px 0 3px;font-size:25px;font-weight:700}.ip-w3 em{color:#5a5a61;font-size:12.5px;font-style:normal}.ip-w3 b[data-letra]{letter-spacing:calc(-.03em * var(--p));text-wrap:balance;margin:2px 0 4px;font-size:19.5px;line-height:1.1}.ip-w3 a{color:#fff;background:#11804a;border-radius:30px;flex:none;align-items:center;gap:6px;min-height:44px;padding:0 15px 0 12px;font-size:15px;font-weight:600;display:flex}.ip-w3 svg{width:19px;height:19px}.ip[data-oscuro] :-webkit-any(.ip-w2,.ip-w3){color:#fff;background:#1c1c1ee8}.ip[data-oscuro] :is(.ip-w2,.ip-w3){color:#fff;background:#1c1c1ee8}.ip[data-oscuro] :-webkit-any(.ip-w2,.ip-w3) :-webkit-any(small,em){color:#a9a9b1}.ip[data-oscuro] :is(.ip-w2,.ip-w3) :is(small,em){color:#a9a9b1}.ip[data-oscuro] .ip-aro:not(.ip-lleno){stroke:#48484c}.ip-muelle{-webkit-backdrop-filter:blur(26px)saturate(1.5);backdrop-filter:blur(26px)saturate(1.5);background:#ffffff42;border-radius:36px;justify-content:space-around;align-items:center;height:92px;padding:0 6px;display:flex;position:absolute;bottom:12px;left:12px;right:12px;box-shadow:inset 0 0 0 .6px #fff6}.ip-ventana{--x:0px;--y:0px;--s:.2;--r:60px;z-index:20;background:var(--papel);transform-origin:50%;border-radius:calc(var(--tira) * 60px);transform:scale(calc(1 - var(--tira) * .42)) translateY(calc(var(--tira) * -60px));animation:ip-abre .46s var(--curva) both;position:absolute;top:0;bottom:0;left:0;right:0;overflow:hidden}.ip-ventana[data-fuera]{pointer-events:none;animation:.4s cubic-bezier(.3,.7,.2,1) both ip-cierra}@keyframes ip-abre{0%{transform:translate(var(--x), var(--y)) scale(var(--s));border-radius:var(--r);opacity:.3}45%{opacity:1}}@keyframes ip-cierra{0%{border-radius:44px;transform:scale(.96)}55%{opacity:1}to{transform:translate(var(--x), var(--y)) scale(var(--s));border-radius:var(--r);opacity:0}}.ip .ip-tirador{z-index:45;touch-action:none;cursor:grab;place-items:end center;height:30px;padding-bottom:8px;display:grid;position:absolute;bottom:0;left:0;right:0}.ip-tirador i{background:var(--tinta);border-radius:5px;width:139px;height:5px;transition:transform .2s}.ip[data-app=tienda] .ip-tirador i{background:#fff}.ip-tirador:hover i{transform:scaleX(1.06)}.ip .ip-tirador:focus-visible{outline-offset:-4px}.ip-pag{background:var(--papel);position:absolute;top:0;bottom:0;left:0;right:0}.ip-cab{z-index:3;padding-top:var(--arriba);height:calc(var(--arriba) + 44px);text-align:center;pointer-events:none;align-items:center;transition:background .2s,box-shadow .2s;display:grid;position:absolute;top:0;bottom:auto;left:0;right:0}.ip-cab[data-baja]{background:color-mix(in srgb, var(--papel) 88%, transparent);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);box-shadow:0 .5px 0 var(--raya)}.ip-cab b{opacity:0;white-space:nowrap;text-overflow:ellipsis;padding:0 60px;font-weight:600;transition:opacity .2s;overflow:hidden}.ip-cab[data-baja] b{opacity:1}.ip .ip-atras{pointer-events:auto;background:var(--hoja);border-radius:50%;place-items:center;width:44px;height:44px;display:grid;position:absolute;bottom:2px;box-shadow:0 1px 8px #0000001f}.ip .ip-atras:not(:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))){left:12px}.ip .ip-atras:not(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))){left:12px}.ip .ip-atras:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)){right:12px}.ip .ip-atras:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)){right:12px}.ip-atras svg{width:25px;height:25px}[dir=rtl] .ip-cab .ip-atras svg,[dir=rtl] .ip-flecha{transform:scaleX(-1)}.ip-rueda{overscroll-behavior:contain;scrollbar-width:none;padding:calc(var(--arriba) + 46px) 16px 50px;touch-action:pan-y;outline:0;position:absolute;top:0;bottom:0;left:0;right:0;overflow-y:auto}.ip-rueda::-webkit-scrollbar{display:none}.ip-pag h2{letter-spacing:calc(-.03em * var(--p))!important;margin:4px 4px 12px!important;font-size:34px!important;font-weight:700!important;line-height:1.15!important}.ip-grupo{margin-bottom:26px}.ip-grupo h3{color:var(--gris);margin:0 16px 7px!important;font-size:13.5px!important;font-weight:500!important}.ip-filas{background:var(--hoja);border-radius:24px;overflow:hidden}.ip-nota{color:var(--gris);margin:8px 16px 0!important;font-size:13.5px!important;line-height:1.38!important}.ip-nota a{color:var(--azul);text-underline-offset:2px;text-decoration:underline}.ip-centro{text-align:center}.ip .ip-fila{text-align:start;align-items:center;gap:12px;width:100%;min-height:50px;padding:8px 16px;display:flex;position:relative}.ip-fila+.ip-fila:before,.ip-filas>:not(.ip-fila)+.ip-fila:before{content:"";top:0;background:var(--raya);height:.6px;position:absolute}.ip-fila+.ip-fila:not(:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):before{left:16px;right:0}.ip-fila+.ip-fila:not(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):before{left:16px;right:0}.ip-filas>:not(.ip-fila)+.ip-fila:not(:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):before{left:16px;right:0}.ip-filas>:not(.ip-fila)+.ip-fila:not(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):before{left:16px;right:0}.ip-fila+.ip-fila:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):before{left:0;right:16px}.ip-fila+.ip-fila:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):before{left:0;right:16px}.ip-filas>:not(.ip-fila)+.ip-fila:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):before{left:0;right:16px}.ip-filas>:not(.ip-fila)+.ip-fila:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):before{left:0;right:16px}.ip-fila:has(.ip-punto):not(:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):before{left:58px}.ip-fila:has(.ip-punto):not(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):before{left:58px}.ip-fila:has(.ip-punto):-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):before{right:58px}.ip-fila:has(.ip-punto):is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):before{right:58px}button.ip-fila:active{background:var(--toque)}.ip-nombre{flex:auto;min-width:0}.ip-valor{color:var(--gris);text-align:end;flex:0 auto;max-width:64%}.ip-flecha{width:18px;height:18px;color:var(--gris);opacity:.6;flex:none;margin-inline-start:-6px}.ip-azul{color:var(--azul)!important}.ip-punto{color:#fff;border-radius:8px;flex:none;place-items:center;width:30px;height:30px;display:grid}.ip-punto svg{width:19px;height:19px}.ip-llave{background:#78788033;border-radius:20px;flex:none;width:51px;height:31px;transition:background .25s;position:relative}.ip-llave:after{content:"";top:2px;width:27px;height:27px;transition:transform .28s var(--curva);background:#fff;border-radius:50%;position:absolute;box-shadow:0 3px 8px #00000026,0 1px 1px #0000001a}.ip-llave:not(:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):after{left:2px}.ip-llave:not(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):after{left:2px}.ip-llave:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):after{right:2px}.ip-llave:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):after{right:2px}.ip-llave[data-on]{background:#34c759}.ip-llave[data-on]:after{transform:translate(20px)}[dir=rtl] .ip-llave[data-on]:after{transform:translate(-20px)}.ip-ficha{margin-bottom:26px}.ip-ficha img{border-radius:16px;flex:none;width:60px;height:60px}.ip-ficha b{font-size:21px;font-weight:600;line-height:1.2;display:block}.ip-ficha small{color:var(--gris);margin-top:2px;font-size:13.5px;line-height:1.3;display:block}.ip .ip-boton{color:#fff;text-align:center;background:#0062cc;border-radius:26px;justify-content:center;align-items:center;gap:8px;width:100%;min-height:50px;padding:8px 20px;font-weight:600;display:flex}.ip .ip-boton[data-suave]{background:color-mix(in srgb, var(--azul) 13%, transparent);color:var(--azul)}.ip-boton svg{flex:none;width:21px;height:21px}.ip-boton:active{opacity:.7}.ip input[type=range]{-webkit-appearance:none;appearance:none;pointer-events:none;background:0 0;width:100%;height:44px;margin:0}.ip-barra{cursor:pointer;touch-action:none;border-radius:22px;flex:1;display:block;position:relative}.ip-barra:not(.ip-alta):before{content:"";background:linear-gradient(to right, #007aff calc(var(--v) * 100%), #78788033 0);border-radius:4px;height:6px;position:absolute;top:19px;left:0;right:0}[dir=rtl] .ip-barra:not(.ip-alta):before{background:linear-gradient(to left, #007aff calc(var(--v) * 100%), #78788033 0)}.ip-barra:not(.ip-alta) input{position:relative}.ip input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;background:#fff;border-radius:50%;width:28px;height:28px;box-shadow:0 2px 8px #0000003d,0 0 0 .5px #0000001f}.ip input[type=range]::-moz-range-thumb{background:#fff;border:0;border-radius:50%;width:28px;height:28px;box-shadow:0 2px 8px #0000003d}.ip-brillo>svg{width:20px;height:20px;color:var(--gris);flex:none}.ip-salud{align-items:center;gap:18px;padding:16px;display:flex}.ip-salud>svg{flex:none;width:96px}.ip-salud .ip-aro{stroke-width:11px;stroke:#78788040}.ip-salud .ip-lleno{stroke:#34c759}.ip-salud p{line-height:1.2;display:grid;position:relative}.ip-salud b{letter-spacing:calc(-.03em * var(--p));font-size:34px;font-weight:700}.ip-salud b svg{color:#34c759;width:32px;height:32px}.ip-salud span{color:var(--gris);font-size:15px}.ip-salud em{font-size:21px;font-style:normal;font-weight:600}.ip-carga{align-items:center;gap:18px;padding:18px 16px;display:flex}.ip-pila{border:3px solid #78788059;border-radius:16px;flex:none;place-items:center;width:104px;height:52px;display:grid;position:relative}.ip-pila:before{content:"";transform:scaleX(calc(.05 + var(--p) * .95));transform-origin:0;background:linear-gradient(#5ee37a,#2dbb55);border-radius:9px;position:absolute;top:4px;bottom:4px;left:4px;right:4px}[dir=rtl] .ip-pila:before{transform-origin:100%}.ip-pila:after{content:"";background:#78788059;border-radius:3px;width:4px;height:16px;position:absolute;top:15px}.ip-pila:not(:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):after{right:-9px}.ip-pila:not(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):after{right:-9px}.ip-pila:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):after{left:-9px}.ip-pila:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):after{left:-9px}.ip-pila svg{opacity:0;width:24px;height:24px;color:var(--tinta);fill:currentColor;position:relative}.ip-carga[data-on] svg{opacity:1}.ip-carga p{line-height:1.15;display:grid}.ip-carga b{letter-spacing:calc(-.03em * var(--p));font-variant-numeric:tabular-nums;font-size:30px;font-weight:700}.ip-carga span:not(.ip-pila){color:var(--gris);font-size:15px}.ip-aspecto{justify-content:space-evenly;padding:18px 10px 14px;display:flex}.ip .ip-aspecto button{justify-items:center;gap:9px;min-width:100px;display:grid}.ip-aspecto span{width:62px;height:122px;box-shadow:0 0 0 1px var(--raya);background:linear-gradient(#9cc6ff,#ffd9c2);border-radius:14px;align-content:center;gap:7px;padding:0 9px;display:grid}.ip-aspecto span i{background:#fff;border-radius:6px;height:17px}.ip-aspecto [data-o] span{background:linear-gradient(#0b1b46,#3b2148)}.ip-aspecto [data-o] span i{background:#3a3a3e}.ip-aspecto em{border-radius:50%;place-items:center;width:23px;height:23px;display:grid;box-shadow:inset 0 0 0 1.5px #8e8e93}.ip-aspecto [aria-checked=true] em{box-shadow:none;color:#fff;background:#007aff}.ip-aspecto em svg{stroke-width:3.2px;width:15px;height:15px}.ip-hz{gap:12px;padding:14px 16px 16px;display:grid}.ip-hz p{gap:7px;display:grid;font-size:14px!important;font-weight:600!important}.ip-hz i{background:#7878801f;border-radius:15px;height:30px;display:block;position:relative;overflow:hidden;container-type:inline-size}.ip-hz i:after{content:"";background:#007aff;border-radius:50%;width:24px;height:24px;animation:2.4s steps(14,end) infinite alternate ip-corre;position:absolute;top:3px;left:3px}.ip-hz i[data-hz="120"]:after{background:#34c759;animation-timing-function:steps(28,end)}@keyframes ip-corre{to{transform:translateX(calc(100 * var(--q,1cqw) - 30px))}}.ip-oled{background:#000;justify-content:center;align-items:center;gap:4px;height:108px;display:flex;overflow:hidden}.ip-oled i{mix-blend-mode:screen;border-radius:50%;width:54px;height:54px;margin:0 -9px}.ip-oled i:first-child{background:#ff2d55}.ip-oled i:nth-child(2){background:#ff9f0a}.ip-oled i:nth-child(3){background:#30d158}.ip-oled i:nth-child(4){background:#0a84ff}.ip-oled i:nth-child(5){background:#bf5af2}.ip-cara{justify-items:center;gap:6px;padding:22px 16px 14px;display:grid}.ip-cara svg{stroke-width:1.3px;color:#007aff;width:92px;height:92px;transition:color .3s}.ip-cara[data-q=mirando] svg{animation:.55s infinite alternate ip-late}.ip-cara[data-q=cara] svg{color:#34c759}.ip-cara p{min-height:24px;font-weight:600!important}.ip-carta{background:var(--hoja);border-radius:26px;grid-template-columns:auto 1fr;align-items:center;gap:4px 13px;margin-bottom:12px;padding:18px;display:grid}.ip-carta .ip-punto{border-radius:11px;width:40px;height:40px}.ip-carta .ip-punto svg{width:24px;height:24px}.ip-carta h3{letter-spacing:calc(-.02em * var(--p))!important;font-size:20px!important;font-weight:700!important;line-height:1.15!important}.ip-carta p{color:var(--gris);grid-column:1/-1;margin:5px 0 8px!important;font-size:15.5px!important;line-height:1.4!important}.ip-carta .ip-boton{grid-column:1/-1;min-height:44px}.ip-camara{color:#fff;padding:var(--arriba) 0 36px;background:#000;flex-direction:column;display:flex;position:absolute;top:0;bottom:0;left:0;right:0}.ip-cam-arriba{justify-content:flex-end;align-items:center;height:46px;padding:0 16px;display:flex}.ip .ip-cam-arriba button{border-radius:50%;place-items:center;width:44px;height:44px;display:grid}.ip-cam-arriba svg{width:21px;height:21px}.ip-cam-arriba [aria-pressed=true]{color:#ffd60a}.ip-cam-arriba [aria-pressed=true] svg{fill:currentColor}.ip-visor{aspect-ratio:3/4;touch-action:none;cursor:grab;flex:none;width:100%;position:relative;overflow:hidden}.ip-vista{background:#8cc6ff;display:block;position:absolute;top:0;bottom:0;left:0;right:0;overflow:hidden}.ip-vista img{aspect-ratio:3/4;object-fit:cover;width:100%;transition:opacity .16s;position:absolute;top:50%;left:0;translate:0 -50%}.ip-vista[data-suave] img{transition:transform .5s var(--curva), opacity .22s .12s}.ip-papel{text-align:center;text-shadow:0 1px 5px #000a;opacity:.95;position:absolute;top:10px;left:0;right:0;font-size:12.5px!important;font-weight:600!important}.ip-parpado{pointer-events:none;background:#000;animation:.32s both ip-parpado;position:absolute;top:0;bottom:0;left:0;right:0}@keyframes ip-parpado{0%{opacity:1}to{opacity:0}}.ip-zoom{direction:ltr;background:#0006;border-radius:30px;gap:6px;padding:4px;display:flex;position:absolute;bottom:14px;left:50%;transform:translate(-50%)}.ip .ip-zoom button{text-align:center;font-variant-numeric:tabular-nums;background:#0009;border-radius:20px;min-width:38px;height:38px;padding:0 7px;font-size:13px;font-weight:600}.ip .ip-zoom [aria-pressed=true]{color:#ffd60a;min-width:48px;font-size:14.5px}.ip .ip-lente{text-align:center;color:#d6d6dc;padding:11px 10px 0;font-size:14px}.ip-cam-abajo{flex:1;justify-content:space-between;align-items:center;padding:0 30px;display:flex}.ip-ultima{border-radius:10px;width:50px;height:50px;display:block;position:relative;overflow:hidden}.ip-ultima img{object-fit:cover;width:100%;height:100%}.ip .ip-disparo{border:4px solid #fff;border-radius:50%;width:74px;height:74px;padding:3px}.ip-disparo i{background:#fff;border-radius:50%;width:100%;height:100%;transition:transform .12s;display:block}.ip-disparo:active i{transform:scale(.86)}.ip .ip-modo{text-align:center;color:#ffd60a;letter-spacing:.02em;font-size:13.5px;font-weight:600}.ip-mosaico{grid-template-columns:repeat(3,1fr);gap:2px;margin:0 -16px 20px;display:grid}.ip .ip-mosaico button{aspect-ratio:1;background:var(--hoja);position:relative;overflow:hidden}.ip .ip-mosaico .ip-grande{aspect-ratio:1/.92;grid-column:1/-1}.ip-mosaico>.ip-grande img{object-fit:cover;object-position:50% 100%;width:100%;height:100%}.ip-mosaico button:focus-visible{outline-offset:-4px!important}.ip-vacio{text-align:center;color:var(--gris);justify-items:center;gap:10px;padding:10px 30px;display:grid}.ip-vacio svg:not(.ip-boton svg){width:34px;height:34px}.ip-foto{background:var(--papel);padding:var(--arriba) 0 40px;flex-direction:column;display:flex;position:absolute;top:0;bottom:0;left:0;right:0}.ip-foto header{text-align:center;grid-template-columns:60px 1fr 60px;align-items:center;height:52px;font-size:15px;font-weight:600;display:grid}.ip-foto header .ip-atras{margin:0 auto;position:static}.ip-foto header .ip-atras svg{width:21px;height:21px}.ip-foto>div{flex:1;align-items:center;min-height:0;display:grid}.ip-foto>div>img{aspect-ratio:1;width:100%}.ip-34{aspect-ratio:3/4;width:100%;position:relative!important;top:auto!important;bottom:auto!important;left:auto!important;right:auto!important}.ip-reloj{color:#fff;padding:calc(var(--arriba) + 36px) 16px 96px;background:#000;flex-direction:column;display:flex;position:absolute;top:0;bottom:0;left:0;right:0}.ip .ip-cuenta{letter-spacing:calc(-.05em * var(--p));text-align:center;font-variant-numeric:tabular-nums;padding:74px 0 78px;font-size:82px;font-weight:300;line-height:1}.ip[dir=rtl] .ip-cuenta{font-size:76px}.ip-mandos{justify-content:space-between;padding:0 6px 22px;display:flex}.ip .ip-mandos button{text-align:center;overflow-wrap:anywhere;background:#2c2c2e;border-radius:50%;width:88px;height:88px;padding:6px;font-size:15px;line-height:1.1;box-shadow:0 0 0 2px #000,0 0 0 4px #2c2c2e}.ip-mandos button:disabled{color:#8e8e93;cursor:default}.ip .ip-mandos [data-si]{color:#4be06e;background:#0b3a19;box-shadow:0 0 0 2px #000,0 0 0 4px #0b3a19}.ip .ip-mandos [data-no]{color:#ff6961;background:#43120f;box-shadow:0 0 0 2px #000,0 0 0 4px #43120f}.ip-vueltas{scrollbar-width:none;min-height:0;list-style:none;overflow-y:auto}.ip-vueltas li{font-variant-numeric:tabular-nums;border-top:.6px solid #333;justify-content:space-between;padding:11px 4px;display:flex}.ip .ip-pista{text-align:center;color:#b3b3ba;padding:14px 24px;font-size:15px;line-height:1.4}.ip-esfera{flex:1;align-content:center;justify-items:center;gap:4px;display:grid}.ip-esfera svg{stroke:#fff;stroke-linecap:round;width:270px;margin-bottom:22px}.ip-esfera circle{fill:#15161a;stroke:none}.ip-esfera .a{stroke-width:6px}.ip-esfera .b{stroke-width:4.5px}.ip-esfera .c{stroke:#ff9f0a;stroke-width:1.6px}.ip-esfera b{letter-spacing:calc(-.04em * var(--p));font-size:60px;font-weight:300;line-height:1.05}.ip-esfera span{color:#b3b3ba}.ip-pie{background:#2c2c2e;border-radius:28px;height:52px;padding:4px;display:flex;position:absolute;bottom:34px;left:60px;right:60px}.ip .ip-pie button{text-align:center;border-radius:24px;flex:1;font-size:15px;font-weight:600}.ip .ip-pie [aria-pressed=true]{color:#ff9f0a;background:#48484c}.ip-calc{color:#fff;padding:var(--arriba) 15px 44px;background:#000;flex-direction:column;justify-content:flex-end;display:flex;position:absolute;top:0;bottom:0;left:0;right:0}.ip-calc output{text-align:right;letter-spacing:calc(-.04em * var(--p));font-variant-numeric:tabular-nums;padding:0 10px 14px;font-weight:300;line-height:1.1}.ip-calc>div{grid-template-columns:repeat(4,1fr);gap:13px;display:grid}.ip .ip-calc button{aspect-ratio:1;text-align:center;letter-spacing:0;background:#333336;border-radius:50px;font-size:33px;font-weight:400}.ip .ip-calc button:active{filter:brightness(1.5)}.ip .ip-calc [data-k=fn]{color:#000;background:#a5a5a9;font-size:27px}.ip .ip-calc [data-k=op]{color:#000;background:#ff9f0a;font-size:37px}.ip .ip-calc [aria-pressed=true]{background:#fff}.ip .ip-calc [data-cero]{aspect-ratio:auto;text-align:left;grid-column:span 2;padding-left:30px}.ip-chat{background:var(--hoja);flex-direction:column;display:flex;position:absolute;top:0;bottom:0;left:0;right:0}.ip[data-oscuro] .ip-chat{background:#000}.ip-chat header{padding:calc(var(--arriba) + 4px) 0 9px;background:var(--papel);box-shadow:0 .5px 0 var(--raya);z-index:1;justify-items:center;font-size:14px;line-height:1.2;display:grid}.ip-chat header img{object-fit:contain;background:#fff;border-radius:50%;width:50px;height:50px;margin-bottom:3px;padding:7px}.ip-chat header b{font-weight:600}.ip-chat header small{color:var(--gris);font-size:12.5px}.ip-chat .ip-rueda{flex:1;min-height:0;padding:14px 14px 10px;position:relative;top:auto;bottom:auto;left:auto;right:auto}.ip-burbujas,.ip-burbujas div{flex-direction:column;gap:7px;display:flex}.ip-burbujas p{max-width:78%;animation:ip-llega .35s var(--curva) both;border-radius:20px;padding:9px 14px!important;line-height:1.32!important}.ip-burbujas .de{color:#000;background:#e9e9eb;align-self:flex-start}.ip-burbujas .de:not(:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))){border-bottom-left-radius:6px}.ip-burbujas .de:not(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))){border-bottom-left-radius:6px}.ip-burbujas .de:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)){border-bottom-right-radius:6px}.ip-burbujas .de:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)){border-bottom-right-radius:6px}.ip[data-oscuro] .ip-burbujas .de{color:#fff;background:#26262a}.ip-burbujas .yo{color:#fff;background:#0a6fe0;align-self:flex-end}.ip-burbujas .yo:not(:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))){border-bottom-right-radius:6px}.ip-burbujas .yo:not(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))){border-bottom-right-radius:6px}.ip-burbujas .yo:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)){border-bottom-left-radius:6px}.ip-burbujas .yo:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)){border-bottom-left-radius:6px}.ip-burbujas a{color:#0b7a3e;text-underline-offset:3px;margin-top:7px;font-weight:600;text-decoration:underline;display:block}.ip[data-oscuro] .ip-burbujas a{color:#5fe08a}.ip-escribe{gap:5px;display:flex;padding:14px!important}.ip-escribe i{background:#8e8e93;border-radius:50%;width:8px;height:8px;animation:.5s infinite alternate ip-late}.ip-escribe i:nth-child(2){animation-delay:.16s}.ip-escribe i:nth-child(3){animation-delay:.32s}.ip-chat footer{flex-wrap:wrap;justify-content:flex-end;gap:7px;padding:8px 12px 36px;display:flex}.ip .ip-chat footer button{min-height:40px;color:var(--azul);box-shadow:inset 0 0 0 1.5px var(--azul);border-radius:20px;padding:7px 14px;font-size:15px;font-weight:500}.ip-chat footer button:disabled{opacity:.45}.ip-chat footer a{color:#fff;background:#11804a;border-radius:24px;flex-basis:100%;place-items:center;min-height:46px;font-weight:600;display:grid}.ip-contacto{background:linear-gradient(#cfe0ff, var(--papel) 46%);text-align:center;align-content:center;justify-items:center;gap:4px;padding:40px 30px;display:grid;position:absolute;top:0;bottom:0;left:0;right:0}.ip[data-oscuro] .ip-contacto{background:linear-gradient(#0f2c78,#000 50%)}.ip-contacto img{object-fit:contain;background:#fff;border-radius:50%;width:128px;height:128px;margin-bottom:8px;padding:16px}.ip-contacto h2{letter-spacing:calc(-.03em * var(--p))!important;font-size:34px!important;font-weight:700!important}.ip-contacto p{color:var(--gris)}.ip .ip-numero{color:var(--tinta);-webkit-user-select:text;user-select:text;margin:10px 0 20px;font-size:27px;font-weight:600}.ip-llamar{background:#1fa648;border-radius:50%;place-items:center;width:78px;height:78px;display:grid;color:#fff!important}.ip-llamar svg{width:62px}.ip-contacto>span{margin-bottom:26px;font-size:14px}.ip-tienda{color:#fff;text-align:center;background:linear-gradient(#1748d8,#0d2f9c);align-content:center;justify-items:center;gap:6px;padding:40px 24px;display:grid;position:absolute;top:0;bottom:0;left:0;right:0}.ip-tienda>img{filter:brightness(0)invert();width:150px}.ip-tienda>b{letter-spacing:.16em;margin-top:8px;padding-left:.16em;font-size:25px;font-weight:800}.ip-tienda>p{max-width:270px;font-size:16px!important}.ip-tienda nav{grid-template-columns:1fr 1fr;gap:10px;width:100%;margin:24px 0 14px;display:grid}.ip .ip-tienda nav button{color:#0d2f9c;text-align:center;background:#fff;border-radius:22px;align-content:center;justify-items:center;gap:8px;min-height:92px;padding:8px;font-size:15px;font-weight:600;display:grid}.ip-tienda nav svg{width:27px;height:27px}.ip-tienda small{opacity:.9;font-size:13px}.ip-centro-control{z-index:38;touch-action:none;-webkit-backdrop-filter:blur(28px)saturate(1.3);backdrop-filter:blur(28px)saturate(1.3);color:#fff;padding:calc(var(--arriba) + 4px) 0 0;background:#0b0d1487;animation:.25s both ip-sale;position:absolute;top:0;bottom:0;left:0;right:0}.ip-centro-control header{justify-content:space-between;padding:0 30px 16px;display:flex}.ip .ip-centro-control header button{background:#ffffff24;border-radius:50%;place-items:center;width:44px;height:44px;display:grid}.ip-cc{width:318px;animation:ip-cae .4s var(--curva) both;direction:ltr;grid-template-columns:repeat(4,69px);gap:14px;margin:0 auto;display:grid}.ip .ip-cc button{background:#ffffff24;border-radius:50%;place-items:center;width:69px;height:69px;display:grid}.ip-cc svg{width:28px;height:28px}.ip-cc4{background:#ffffff1c;border-radius:36px;grid-area:span 2/span 2;grid-template-columns:1fr 1fr;gap:12px;padding:11px;display:grid}.ip .ip-cc4 button{width:59px;height:59px}.ip-cc4 svg{width:25px;height:25px}.ip-alta{background:linear-gradient(to top, #fff calc(var(--v) * 100%), #ffffff24 0);grid-row:span 2;height:152px;overflow:hidden;border-radius:36px!important}.ip-alta input[type=range]{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)rotate(-90deg);width:152px!important;height:69px!important}.ip-alta input[type=range]::-webkit-slider-thumb{opacity:0}.ip-alta input[type=range]::-moz-range-thumb{opacity:0}.ip-alta svg{color:#8e8e93;pointer-events:none;margin-left:-14px;position:absolute;bottom:16px;left:50%}@keyframes ip-cae{0%{opacity:0;transform:translateY(-40px)scale(.94)}}.ip-vol{background:linear-gradient(to top, #fff calc(var(--v) * 100%), #26262acc 0);z-index:55;width:46px;height:164px;transition:transform .4s var(--curva);pointer-events:none;border-radius:24px;position:absolute;top:24%;left:14px;transform:translate(-80px);box-shadow:0 4px 24px #0004}.ip-vol[data-ver]{transform:none}.ip-vol svg{color:#8e8e93;width:22px;height:22px;position:absolute;bottom:14px;left:12px}.ip-apagar{z-index:58;-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);color:#fff;background:#000000ad;animation:.25s both ip-sale;position:absolute;top:0;bottom:0;left:0;right:0}.ip-riel{background:#fff3;border-radius:40px;align-items:center;width:302px;height:76px;margin-left:-151px;display:grid;position:absolute;top:17%;left:50%}.ip-riel span{text-align:center;opacity:var(--q);grid-area:1/1;padding-inline-start:82px;padding-inline-end:14px;font-size:18px;line-height:1.2}.ip .ip-riel button{color:#ff3b30;width:68px;height:68px;transform:translateX(var(--d));touch-action:none;cursor:grab;background:#fff;border-radius:50%;grid-area:1/1;place-items:center;margin-inline-start:4px;display:grid}.ip-riel svg{stroke-width:2.6px;width:30px;height:30px}.ip .ip-cancela{justify-items:center;gap:9px;min-width:90px;display:grid;position:absolute;bottom:78px;left:50%;transform:translate(-50%)}.ip-cancela svg{background:#fff3;border-radius:50%;width:66px;height:66px;padding:19px}@media (prefers-reduced-motion:reduce){.ip *,.ip :before,.ip :after{transition-duration:10ms!important;animation-duration:10ms!important;animation-iteration-count:1!important;animation-delay:0s!important}}@supports not (color:color-mix(in srgb, red, blue)){.ip-cab[data-baja]{background:var(--papel)}.ip .ip-boton[data-suave]{background:#0062cc21}}`,r=`.m3{--fondo:#e3e8f2;background:radial-gradient(110% 80% at 50% 26%, #fff, color-mix(in srgb, var(--fondo) 38%, #f3f5fa) 62%, color-mix(in srgb, var(--fondo) 74%, #e6eaf3));color:#1d1d1f;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;width:100%;height:100%;font-size:16px;line-height:1.4;position:relative;overflow:clip}.m3 *,.m3 :before{box-sizing:border-box}.m3 :-webkit-any(button,a){touch-action:manipulation}.m3 :is(button,a){touch-action:manipulation}.m3 button{font:inherit;letter-spacing:inherit;color:inherit;cursor:pointer}.m3-zona{touch-action:none;cursor:grab;outline:0;position:absolute;top:0;bottom:0;left:0;right:0}.m3-zona:active{cursor:grabbing}.m3-zona:focus-visible:after{content:"";pointer-events:none;border-radius:24px;position:absolute;top:6px;bottom:6px;left:6px;right:6px;box-shadow:inset 0 0 0 3px #1748d8}.m3-sombra{transform-origin:50% 0;pointer-events:none;background:radial-gradient(closest-side,#1a2036a6,#1a203657 45%,#1a203600);width:100px;height:26px;margin:-8px 0 0 -50px;position:absolute;top:0;left:0}.m3 canvas{pointer-events:none;width:100%;height:100%;display:block;position:absolute;top:0;bottom:0;left:0;right:0}.m3-luz{transform-origin:0 0;pointer-events:none;width:0;height:0;position:absolute;top:50%;left:50%}.m3[data-modo=uso] .m3-luz{pointer-events:auto}.m3-luz>.ip{cursor:default;left:calc(var(--ancho) / -2);top:calc(var(--alto) / -2)}.m3-barra{z-index:5;top:max(10px, env(safe-area-inset-top,0px));padding:0 max(8px, env(safe-area-inset-right,0px)) 0 max(8px, env(safe-area-inset-left,0px));pointer-events:none;grid-template-columns:46px minmax(0,1fr) 46px;place-items:center;gap:5px;display:grid;position:absolute;left:0;right:0}.m3-barra>*{pointer-events:auto}.m3-redondo{background:#fff;border:0;border-radius:50%;place-items:center;width:44px;height:44px;display:grid;box-shadow:0 1px 2px #1a203626,0 6px 20px #1a20361f}.m3-redondo svg{width:21px;height:21px}.m3-vistas{-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);background:#ffffffd9;border-radius:26px;grid-template-columns:repeat(3,minmax(0,1fr));width:100%;max-width:372px;padding:4px;display:grid;box-shadow:0 1px 2px #1a203626,0 6px 20px #1a20361f}.m3-vistas button{letter-spacing:-.02em;white-space:nowrap;text-overflow:ellipsis;background:0 0;border:0;border-radius:22px;min-height:38px;padding:0 3px;font-size:14px;font-weight:600;transition:background .2s,color .2s;overflow:hidden}.m3-vistas button[aria-pressed=true]{color:#fff;background:#1748d8}.m3-hoja{z-index:4;padding:8px 18px max(16px, env(safe-area-inset-bottom,0px));pointer-events:none;gap:9px;display:grid;position:absolute;bottom:0;left:0;right:0}.m3-hoja>*{pointer-events:auto}.m3-hoja[hidden]{display:none}@media (min-width:680px) and (max-width:899px) and (min-height:481px){.m3-hoja{left:calc(50% - 320px);right:calc(50% - 320px)}}:where(.m3) :where(h2,h3,p,ul){margin:0;padding:0}.m3-nombre{letter-spacing:-.02em;font-family:Archivo,Inter,sans-serif;font-size:26px;font-weight:800;font-stretch:112%;line-height:1.04}.m3-dato{color:#55565c;font-size:14.5px;overflow:hidden;margin-top:3px!important}.m3-dato>span{flex-wrap:wrap;margin-inline-start:-15px;display:flex}.m3-dato>span>span{padding-inline-start:15px;position:relative}.m3-dato>span>span:before{content:"·";color:#55565c;font-weight:400;position:absolute}.m3-dato>span>span:not(:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):before{left:6px}.m3-dato>span>span:not(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi))):before{left:6px}.m3-dato>span>span:-webkit-any(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):before{right:6px}.m3-dato>span>span:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)):before{right:6px}.m3-dato b{vertical-align:-1.5px;border-radius:50%;width:14px;height:14px;margin-inline-end:6px;display:inline-block;box-shadow:inset 0 0 0 1px #0000002b}.m3-fila{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;display:grid}.m3-fila .m3-boton{padding-inline-start:13px;padding-inline-end:13px}.m3-boton{text-align:center;color:#1d1d1f;background:#fff;border:0;border-radius:27px;justify-content:center;align-items:center;gap:8px;min-height:48px;padding:8px 20px;font-weight:600;line-height:1.15;text-decoration:none;transition:background .2s;display:inline-flex;box-shadow:inset 0 0 0 1.5px #c9ccd6}.m3-boton svg{flex:none;width:20px;height:20px}.m3 .m3-boton[data-a]{color:#fff;box-shadow:none;background:#1748d8}.m3 .m3-boton[data-w]{color:#fff;box-shadow:none;background:#11804a}.m3-nota{color:#5f6066;text-wrap:pretty;font-size:11.5px;line-height:1.32}.m3-precio{color:#1d1d1f;font-weight:700}.m3-pista{z-index:3;top:calc(max(10px, env(safe-area-inset-top,0px)) + 54px);color:#fff;white-space:nowrap;pointer-events:none;background:#1d1d1fd9;border-radius:22px;align-items:center;gap:8px;padding:7px 15px;font-size:14.5px;font-weight:600;transition:opacity .35s;display:flex;position:absolute;left:50%;transform:translate(-50%)}.m3-pista[data-fuera]{opacity:0}.m3-pista svg{width:18px;height:18px}.m3-puntos{pointer-events:none;z-index:2;position:absolute;top:0;bottom:0;left:0;right:0}.m3-punto{pointer-events:auto;background:0 0;border:0;place-items:center;width:40px;height:40px;margin:-20px 0 0 -20px;padding:0;transition:opacity .3s;display:grid;position:absolute;top:0;left:0}.m3-punto:before{content:"";background:#1748d8;border-radius:50%;width:15px;height:15px;transition:transform .25s;box-shadow:0 0 0 4px #ffffffeb,0 2px 10px #0006}.m3-punto[aria-pressed=true]:before{background:#ffc83d;transform:scale(1.35)}.m3-puntos[data-uno] .m3-punto{opacity:0;pointer-events:none}.m3-pieza{background:#fff;border-radius:24px;gap:5px;padding:15px 16px 16px;display:grid;box-shadow:0 1px 2px #1a20361f,0 10px 34px #1a203624}.m3-pieza header{justify-content:space-between;align-items:center;gap:8px;display:flex}.m3-pieza h3{letter-spacing:-.02em;font-size:20px;font-weight:700;line-height:1.15}.m3-pieza p{color:#45464c}.m3-pieza header div{flex:none;gap:6px;display:flex}.m3-pieza .m3-redondo{box-shadow:none;background:#eef1f8}.m3-pieza small{color:#5f6066;font-size:13.5px}[dir=rtl] .m3-pieza .m3-redondo svg{transform:scaleX(-1)}.m3-lista{list-style:none;display:none}.m3-plano{position:absolute;top:0;bottom:0;left:0;right:0;overflow:hidden}.m3-plano>div{background:#0a0a0c;border:12px solid #0a0a0c;position:absolute;box-shadow:0 0 0 3px #7d7f88,0 30px 60px #1a203640;box-sizing:content-box!important}.m3-boton:disabled{opacity:.4;cursor:default}@media (min-width:900px){.m3-barra{padding:0 max(18px, env(safe-area-inset-right,0px)) 0 max(18px, env(safe-area-inset-left,0px));grid-template-columns:1fr auto 1fr;top:18px}.m3-barra>:first-child{justify-self:start}.m3-barra>:last-child{justify-self:end}.m3-vistas{width:400px;max-width:none}.m3-vistas button{font-size:15px}.m3-hoja{left:auto;right:max(30px, env(safe-area-inset-right,0px));scrollbar-width:thin;pointer-events:auto;background:#fffffff2;border-radius:30px;gap:17px;width:372px;max-height:calc(100% - 110px);padding:26px;top:84px;bottom:auto;overflow-y:auto;box-shadow:0 1px 2px #1a20361f,0 18px 60px #1a20362e}[dir=rtl] .m3-hoja{right:auto;left:max(30px, env(safe-area-inset-left,0px))}.m3-pista{top:82px;left:calc(50% - 206px)}[dir=rtl] .m3-pista{left:calc(50% + 206px)}.m3-nombre{font-size:36px}.m3-dato{font-size:16px}.m3-dato>span>.m3-precio{flex-basis:100%;margin-top:5px;font-size:24px;line-height:1.2}.m3-dato>span>.m3-precio:before{display:none}.m3-fila{grid-template-columns:1fr}.m3-pieza{box-shadow:none;background:0 0;padding:0}.m3-lista{gap:2px;display:grid;margin:0 -10px!important}.m3-lista[data-dos]{grid-template-columns:1fr 1fr}.m3-lista button{text-align:start;background:0 0;border:0;border-radius:14px;align-items:center;gap:11px;width:100%;min-height:41px;padding:5px 12px;font-weight:500;display:flex}.m3-lista button[aria-pressed=true]{color:#0f3bbd;background:#e3eaff;font-weight:700}.m3-lista svg{color:#1748d8;flex:none;width:20px;height:20px}.m3-lista span{color:#0f3bbd;background:#e3eaff;border-radius:50%;flex:none;place-items:center;width:24px;height:24px;font-size:13px;font-weight:700;display:grid}}@media (max-width:899px){.m3-solo-ancho{display:none!important}}@media (max-width:379px){.m3-hoja{padding-inline-start:14px;padding-inline-end:14px}.m3-boton{gap:6px;padding-inline-start:12px;padding-inline-end:12px;font-size:15px}.m3-vistas button{font-size:13px}}@media (max-width:339px){.m3-vistas button{font-size:11.5px}}@media (max-height:700px) and (max-width:899px){.m3-hoja{padding-bottom:max(10px, env(safe-area-inset-bottom,0px));gap:7px}.m3-nombre{font-size:22px}.m3-boton{min-height:44px;padding-block-start:5px;padding-block-end:5px}.m3-nota{font-size:10.5px}.m3-pista{padding:6px 14px;font-size:13px}}@media (min-width:900px) and (max-height:520px){.m3-barra{top:10px}.m3-hoja{border-radius:26px;gap:9px;max-height:calc(100% - 74px);padding:15px 18px;top:64px}.m3-nombre{font-size:23px}.m3-dato>span>.m3-precio{margin-top:2px;font-size:18px}.m3-fila{grid-template-columns:repeat(2,minmax(0,1fr))}.m3-boton{min-height:44px;padding:5px 12px;font-size:15px}.m3-lista button{min-height:38px}.m3-nota{font-size:10.5px}.m3-pista{padding:5px 13px;font-size:13px;top:60px}}@media (max-height:480px) and (max-width:899px){.m3-hoja .m3-nota{display:none}.m3-hoja{padding-right:max(18px, env(safe-area-inset-right,0px));max-height:calc(100% - 60px);left:50%;overflow-y:auto}[dir=rtl] .m3-hoja{padding:8px 18px max(10px, env(safe-area-inset-bottom,0px)) max(18px, env(safe-area-inset-left,0px));left:0;right:50%}.m3-pista{left:25%}[dir=rtl] .m3-pista{left:75%}}@media (hover:hover){.m3-redondo:hover,.m3-boton:hover{background:#f1f4fb}.m3 .m3-boton[data-a]:hover{background:#0f3bbd}.m3 .m3-boton[data-w]:hover{background:#0d6b3d}.m3-punto:hover:before{transform:scale(1.2)}.m3-lista button:hover{background:#eef1f8}}`,i=e=>e?.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase();function a(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:i(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var o=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},s=e=>{let t=o(e);return t.charAt(0).toUpperCase()+t.slice(1)},c=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),l={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function u(e){return e!=null}function d(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??l.width,a=e.size??e.height??l.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],d=t.className?.split(` `).filter(Boolean)??[],f=t.includeDefaultClasses===!1?c(...d):c(`lucide`,...s,...d),p=t.absoluteStrokeWidth?Number(t.strokeWidth??l[`stroke-width`])*Number(e.size??e.width??l.width)/Number(t.size??t.width??l.width):t.strokeWidth??l[`stroke-width`];return[`svg`,{...Object.entries(l).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&u(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&u(t.width)&&{[r(`width`)]:t.width},...`height`in t&&u(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:p,...f&&{[r(`class`)]:f},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function f(e,t={}){return d(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var p=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},m=(0,e.createContext)({}),h=()=>(0,e.useContext)(m),g=(0,e.forwardRef)(({color:t,size:n,width:r,height:i,strokeWidth:a,absoluteStrokeWidth:o,nonScalingStroke:s,className:l=``,children:u,iconNode:d=[],icon:m={node:d,aliases:[],size:24},...g},_)=>{let{size:v=24,strokeWidth:y=2,absoluteStrokeWidth:b=!1,nonScalingStroke:x=!1,color:S=`currentColor`,className:C=``}=h()??{},w=!!u||p(g),[T,E,D=[]]=f(m,{color:t??S,width:r??n??v,height:i??n??v,strokeWidth:a??y,absoluteStrokeWidth:o??b,nonScalingStroke:s??x,className:c(C,l),hasA11yProp:w,attributes:g});return(0,e.createElement)(T,{ref:_,...E},[...D.map(([t,n])=>(0,e.createElement)(t,n)),...Array.isArray(u)?u:[u]])});function _(t,n=[],r=[]){let i=typeof t==`string`?a(t,n,r):t,o=(0,e.forwardRef)(({className:t,...n},r)=>(0,e.createElement)(g,{ref:r,icon:i,className:t,...n}));return i.name&&(o.displayName=s(i.name)),o}var v={name:`aperture`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m14.31 8 5.74 9.94`,key:`1y6ab4`}],[`path`,{d:`M9.69 8h11.48`,key:`1wxppr`}],[`path`,{d:`m7.38 12 5.74-9.94`,key:`1grp0k`}],[`path`,{d:`M9.69 16 3.95 6.06`,key:`libnyf`}],[`path`,{d:`M14.31 16H2.83`,key:`x5fava`}],[`path`,{d:`m16.62 12-5.74 9.94`,key:`1vwawt`}]]};v.node;var y=_(v),b={name:`battery-charging`,size:24,node:[[`path`,{d:`m11 7-3 5h4l-3 5`,key:`b4a64w`}],[`path`,{d:`M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935`,key:`lre1cr`}],[`path`,{d:`M22 14v-4`,key:`14q9d5`}],[`path`,{d:`M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936`,key:`13q5k0`}]]};b.node;var x=_(b),S={name:`battery-full`,size:24,node:[[`path`,{d:`M10 10v4`,key:`1mb2ec`}],[`path`,{d:`M14 10v4`,key:`1nt88p`}],[`path`,{d:`M22 14v-4`,key:`14q9d5`}],[`path`,{d:`M6 10v4`,key:`1n77qd`}],[`rect`,{x:`2`,y:`6`,width:`16`,height:`12`,rx:`2`,key:`13zb55`}]]};S.node;var C=_(S),w={name:`bell-off`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742`,key:`178tsu`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05`,key:`1hqiys`}]]};w.node;var T=_(w),E={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}]]};E.node;var D=_(E),O={name:`bluetooth`,size:24,node:[[`path`,{d:`m7 7 10 10-5 5V2l5 5L7 17`,key:`1q5490`}]]};O.node;var k=_(O),A={name:`camera`,size:24,node:[[`path`,{d:`M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z`,key:`18u6gg`}],[`circle`,{cx:`12`,cy:`13`,r:`3`,key:`1vg3eu`}]]};A.node;var j=_(A),M={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};M.node;var N=_(M),P={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};P.node;var ee=_(P),te={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};te.node;var ne=_(te),re={name:`cpu`,size:24,node:[[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M17 20v2`,key:`1rnc9c`}],[`path`,{d:`M17 2v2`,key:`11trls`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M2 17h2`,key:`7oei6x`}],[`path`,{d:`M2 7h2`,key:`asdhe0`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`M20 17h2`,key:`1fpfkl`}],[`path`,{d:`M20 7h2`,key:`1o8tra`}],[`path`,{d:`M7 20v2`,key:`4gnj0m`}],[`path`,{d:`M7 2v2`,key:`1i4yhu`}],[`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`,key:`1vbyd7`}],[`rect`,{x:`8`,y:`8`,width:`8`,height:`8`,rx:`1`,key:`z9xiuo`}]]};re.node;var ie=_(re),ae={name:`fingerprint-pattern`,size:24,node:[[`path`,{d:`M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4`,key:`1nerag`}],[`path`,{d:`M14 13.12c0 2.38 0 6.38-1 8.88`,key:`o46ks0`}],[`path`,{d:`M17.29 21.02c.12-.6.43-2.3.5-3.02`,key:`ptglia`}],[`path`,{d:`M2 12a10 10 0 0 1 18-6`,key:`ydlgp0`}],[`path`,{d:`M2 16h.01`,key:`1gqxmh`}],[`path`,{d:`M21.8 16c.2-2 .131-5.354 0-6`,key:`drycrb`}],[`path`,{d:`M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2`,key:`1tidbn`}],[`path`,{d:`M8.65 22c.21-.66.45-1.32.57-2`,key:`13wd9y`}],[`path`,{d:`M9 6.8a6 6 0 0 1 9 5.2v2`,key:`1fr1j5`}]],aliases:[`fingerprint`]};ae.node;var F=_(ae),I={name:`flashlight`,size:24,node:[[`path`,{d:`M12 13v1`,key:`176q98`}],[`path`,{d:`M17 2a1 1 0 0 1 1 1v4a3 3 0 0 1-.6 1.8l-.6.8A4 4 0 0 0 16 12v8a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-8a4 4 0 0 0-.8-2.4l-.6-.8A3 3 0 0 1 6 7V3a1 1 0 0 1 1-1z`,key:`17vh7j`}],[`path`,{d:`M6 6h12`,key:`n6hhss`}]]};I.node;var L=_(I),oe={name:`gauge`,size:24,node:[[`path`,{d:`m12 14 4-4`,key:`9kzdfg`}],[`path`,{d:`M3.34 19a10 10 0 1 1 17.32 0`,key:`19p75a`}]]};oe.node;var R=_(oe),se={name:`image`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}],[`circle`,{cx:`9`,cy:`9`,r:`2`,key:`af1f0g`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,key:`1xmnt7`}]]};se.node;var ce=_(se),le={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]};le.node;var ue=_(le),de={name:`layers`,size:24,node:[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]],aliases:[`layers-3`]};de.node;var fe=_(de),pe={name:`lock-open`,size:24,node:[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 9.9-1`,key:`1mm8w8`}]],aliases:[`unlock`]};pe.node;var me=_(pe),he={name:`lock`,size:24,node:[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]};he.node;var ge=_(he),_e={name:`message-circle`,size:24,node:[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`,key:`1sd12s`}]]};_e.node;var ve=_(_e),ye={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};ye.node;var z=_(ye),be={name:`move-horizontal`,size:24,node:[[`path`,{d:`m18 8 4 4-4 4`,key:`1ak13k`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}],[`path`,{d:`m6 8-4 4 4 4`,key:`15zrgr`}]]};be.node;var xe=_(be),Se={name:`phone`,size:24,node:[[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,key:`9njp5v`}]]};Se.node;var B=_(Se),Ce={name:`plane`,size:24,node:[[`path`,{d:`M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z`,key:`1v9wt8`}]]};Ce.node;var V=_(Ce),H={name:`power`,size:24,node:[[`path`,{d:`M12 2v10`,key:`mnfbl`}],[`path`,{d:`M18.4 6.6a9 9 0 1 1-12.77.04`,key:`obofu9`}]]};H.node;var we=_(H),Te={name:`rectangle-ellipsis`,size:24,node:[[`rect`,{width:`20`,height:`12`,x:`2`,y:`6`,rx:`2`,key:`9lu3g6`}],[`path`,{d:`M12 12h.01`,key:`1mp3jc`}],[`path`,{d:`M17 12h.01`,key:`1m0b6t`}],[`path`,{d:`M7 12h.01`,key:`eqddd0`}]],aliases:[`form-input`]};Te.node;var Ee=_(Te),et={name:`scan-face`,size:24,node:[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}],[`path`,{d:`M8 14s1.5 2 4 2 4-2 4-2`,key:`1y1vjs`}],[`path`,{d:`M9 9h.01`,key:`1q5me6`}],[`path`,{d:`M15 9h.01`,key:`x1ddxp`}]]};et.node;var tt=_(et),nt={name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};nt.node;var rt=_(nt),it={name:`shield-check`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]};it.node;var at=_(it),ot={name:`smartphone`,size:24,node:[[`rect`,{width:`14`,height:`20`,x:`5`,y:`2`,rx:`2`,ry:`2`,key:`1yt0o3`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}]]};ot.node;var st=_(ot),ct={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]};ct.node;var lt=_(ct),ut={name:`sun-medium`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 3v1`,key:`1asbbs`}],[`path`,{d:`M12 20v1`,key:`1wcdkc`}],[`path`,{d:`M3 12h1`,key:`lp3yf2`}],[`path`,{d:`M20 12h1`,key:`1vloll`}],[`path`,{d:`m18.364 5.636-.707.707`,key:`1hakh0`}],[`path`,{d:`m6.343 17.657-.707.707`,key:`18m9nf`}],[`path`,{d:`m5.636 5.636.707.707`,key:`1xv1c5`}],[`path`,{d:`m17.657 17.657.707.707`,key:`vl76zb`}]]};ut.node;var dt=_(ut),ft={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};ft.node;var pt=_(ft),mt={name:`timer`,size:24,node:[[`line`,{x1:`10`,x2:`14`,y1:`2`,y2:`2`,key:`14vaq8`}],[`line`,{x1:`12`,x2:`15`,y1:`14`,y2:`11`,key:`17fdiu`}],[`circle`,{cx:`12`,cy:`14`,r:`8`,key:`1e1u0o`}]]};mt.node;var ht=_(mt),gt={name:`trash`,size:24,node:[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]],aliases:[`trash-2`]};gt.node;var _t=_(gt),vt={name:`triangles-centerline-dashed-horizontal`,size:24,node:[[`path`,{d:`M10 12H8`,key:`s88cx1`}],[`path`,{d:`M16 12h-2`,key:`10asgb`}],[`path`,{d:`M22 12h-2`,key:`14jgyd`}],[`path`,{d:`M4 12H2`,key:`rhcxmi`}],[`path`,{d:`M7.298 20.288A1 1 0 008 22h8a1 1 0 00.703-1.712l-3.991-3.99a1 1 0 00-1.424-.001z`,key:`15ue1v`}],[`path`,{d:`M7.298 3.712A1 1 0 018 2h8a1 1 0 01.703 1.712l-3.991 3.99a1 1 0 01-1.424.001z`,key:`lzh03e`}]],aliases:[`flip-horizontal-2`]};vt.node;var yt=_(vt),bt={name:`volume-2`,size:24,node:[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`,key:`1q6k2b`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`,key:`ijwkga`}]]};bt.node;var xt=_(bt),St={name:`wifi`,size:24,node:[[`path`,{d:`M12 20h.01`,key:`zekei9`}],[`path`,{d:`M2 8.82a15 15 0 0 1 20 0`,key:`dnpr2z`}],[`path`,{d:`M5 12.859a10 10 0 0 1 14 0`,key:`1x1e6c`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`,key:`1bycff`}]]};St.node;var Ct=_(St),wt={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};wt.node;var Tt=_(wt),Et={name:`zap-off`,size:24,node:[[`path`,{d:`M10.768 5.111 13.44 2.44a1.5 1.5 0 012.474 1.561l-1.633 4.625`,key:`l6h226`}],[`path`,{d:`m18.889 13.232.672-.672A1.5 1.5 0 0018.5 10h-2.844`,key:`1717b9`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`m7.94 7.94-3.5 3.499A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l5.5-5.5`,key:`1bjzrh`}]]};Et.node;var en=_(Et),tn={name:`zap`,size:24,node:[[`path`,{d:`M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z`,key:`1v7up4`}]]};tn.node;var nn=_(tn),rn={name:`zoom-in`,size:24,node:[[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}],[`line`,{x1:`21`,x2:`16.65`,y1:`21`,y2:`16.65`,key:`13gj7c`}],[`line`,{x1:`11`,x2:`11`,y1:`8`,y2:`14`,key:`1vmskp`}],[`line`,{x1:`8`,x2:`14`,y1:`11`,y2:`11`,key:`durymu`}]]};rn.node;var an=_(rn),on=e=>e?e.replace(/(GB|TB)$/,` $1`):``,sn={chip:`A16 Bionic`,cpu:6,gpu:5,neural:16,hz:120,nits:1e3,hdr:1600,sol:2e3,material:`acero`,lentes:[{x:.5,mm:13,mp:12,f:`2.2`,tipo:`ultra`},{x:1,mm:24,mp:48,f:`1.78`,tipo:`main`},{x:2,mm:48,mp:12,f:`1.78`,tipo:`main`},{x:3,mm:77,mp:12,f:`2.8`,tipo:`tele`}],optico:3,digital:15,frontal:[12,`1.9`],wifi:`Wi-Fi 6`,bt:`5.3`,puerto:`Lightning`,gb:[`128 GB`,`256 GB`,`512 GB`,`1 TB`],w:20,magsafe:15,extra:[`isla`,`siempre`]},cn={"18-pro":{chip:`A20 Pro`,cpu:6,gpu:7,neural:16,pulgadas:6.3,px:[2622,1206],hz:120,nits:1e3,hdr:1600,sol:3e3,medidas:[15,7.19,.88],peso:211,material:`ceramic`,lentes:[{x:.5,mm:13,mp:48,f:`2.2`,tipo:`ultra`},{x:1,mm:24,mp:48,f:`1.48`,tipo:`main`},{x:2,mm:48,mp:12,f:`1.48`,tipo:`main`},{x:4,mm:100,mp:48,f:`2.8`,tipo:`tele`},{x:8,mm:200,mp:12,f:`2.8`,tipo:`tele`}],optico:8,digital:40,frontal:[18,`1.9`],wifi:`Wi-Fi 7`,bt:`6`,puerto:`USB-C`,gb:[`256 GB`,`512 GB`,`1 TB`,`2 TB`],minutos:15,w:60,magsafe:25,extra:[`isla`,`siempre`,`boton`,`control`]},"14-pro-max":{...sn,pulgadas:6.7,px:[2796,1290],medidas:[16.07,7.76,.78],peso:240,minutos:35},"14-pro":{...sn,pulgadas:6.1,px:[2556,1179],medidas:[14.75,7.15,.78],peso:206,minutos:30},14:{chip:`A15 Bionic`,cpu:6,gpu:5,neural:16,pulgadas:6.1,px:[2532,1170],hz:60,nits:800,hdr:1200,medidas:[14.67,7.15,.78],peso:172,material:`aluminio`,lentes:[{x:.5,mm:13,mp:12,f:`2.4`,tipo:`ultra`},{x:1,mm:26,mp:12,f:`1.5`,tipo:`main`}],optico:1,digital:5,frontal:[12,`1.9`],wifi:`Wi-Fi 6`,bt:`5.3`,puerto:`Lightning`,gb:[`128 GB`,`256 GB`,`512 GB`],minutos:30,w:20,magsafe:15,extra:[`accion`]}},ln,un,dn,fn,pn,mn,hn,gn,_n,vn=1e3,yn=1001,bn=1002,xn=1003,Sn=1004,Cn=1005,wn=1006,Tn=1007,En=1008,er=1009,tr=1010,nr=1011,rr=1012,ir=1013,ar=1014,or=1015,sr=1016,cr=1017,lr=1018,ur=1020,dr=35902,fr=35899,pr=1021,mr=1022,hr=1023,gr=1026,_r=1027,vr=1028,yr=1029,br=1030,xr=1031,Sr=1033,Cr=33776,wr=33777,Tr=33778,Er=33779,ei=35840,ti=35841,ni=35842,ri=35843,ii=36196,ai=37492,oi=37496,si=37488,ci=37489,li=37490,ui=37491,di=37808,fi=37809,pi=37810,mi=37811,hi=37812,gi=37813,_i=37814,vi=37815,yi=37816,bi=37817,xi=37818,Si=37819,Ci=37820,wi=37821,Ti=36492,Ei=36494,ea=36495,ta=36283,na=36284,ra=36285,ia=36286,aa=2300,oa=2301,sa=2302,ca=2303,la=2400,ua=2401,da=2402,fa=3200,pa=`srgb`,ma=`srgb-linear`,ha=`linear`,ga=`srgb`,_a=7680,va=35044,ya=2e3;function ba(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xa(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Sa(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ca(){let e=Sa(`canvas`);return e.style.display=`block`,e}var wa={};function Ta(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ea(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=Ea(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=Ea(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function eo(...e){let t=e.join(` `);t in wa||(wa[t]=!0,U(...e))}function to(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var no={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ro=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},io=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ao=Math.PI/180,oo=180/Math.PI;function so(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(io[e&255]+io[e>>8&255]+io[e>>16&255]+io[e>>24&255]+`-`+io[t&255]+io[t>>8&255]+`-`+io[t>>16&15|64]+io[t>>24&255]+`-`+io[n&63|128]+io[n>>8&255]+`-`+io[n>>16&255]+io[n>>24&255]+io[r&255]+io[r>>8&255]+io[r>>16&255]+io[r>>24&255]).toLowerCase()}function G(e,t,n){return Math.max(t,Math.min(n,e))}function co(e,t){return(e%t+t)%t}function lo(e,t,n){return(1-n)*e+n*t}function uo(e){return 2**Math.floor(Math.log2(e))}function fo(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function po(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mo(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fo(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}hn=Symbol.iterator;var K=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[hn](){yield this.x,yield this.y}};ln=K,ln.prototype.isVector2=!0;var ho=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(G(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};gn=Symbol.iterator;var q=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_o.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_o.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return go.copy(this).projectOnVector(e),this.sub(go)}reflect(e){return this.sub(go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[gn](){yield this.x,yield this.y,yield this.z}};un=q,un.prototype.isVector3=!0;var go=new q,_o=new ho,J=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return eo(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vo.makeScale(e,t)),this}rotate(e){return eo(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vo.makeRotation(-e)),this}translate(e,t){return eo(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dn=J,dn.prototype.isMatrix3=!0;var vo=new J,yo=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bo=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Y=function(){let e={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xo(e.r),e.g=xo(e.g),e.b=xo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=So(e.r),e.g=So(e.g),e.b=So(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ha:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ma]:{primaries:t,whitePoint:r,transfer:ha,toXYZ:yo,fromXYZ:bo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pa},outputColorSpaceConfig:{drawingBufferColorSpace:pa}},[pa]:{primaries:t,whitePoint:r,transfer:ga,toXYZ:yo,fromXYZ:bo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pa}}}),e}();function xo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function So(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Co,wo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Co===void 0&&(Co=Sa(`canvas`)),Co.width=e.width,Co.height=e.height;let t=Co.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Co}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Sa(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xo(t[e]/255)*255):t[e]=xo(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},To=0,Eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=so(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(es(r[t].image)):e.push(es(r[t]))}else e=es(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function es(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var ts=0,ns=new q,rs=class e extends ro{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=yn,i=yn,a=wn,o=En,s=hr,c=er,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ts++}),this.uuid=so(),this.name=``,this.source=new Eo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ns).x}get height(){return this.source.getSize(ns).y}get depth(){return this.source.getSize(ns).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x-=Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case bn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y-=Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case bn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rs.DEFAULT_IMAGE=null,rs.DEFAULT_MAPPING=300,rs.DEFAULT_ANISOTROPY=1,_n=Symbol.iterator;var is=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=G(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this.w=G(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this.w=G(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[_n](){yield this.x,yield this.y,yield this.z,yield this.w}};fn=is,fn.prototype.isVector4=!0;var as=class extends ro{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new is(0,0,e,t),this.scissorTest=!1,this.viewport=new is(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new rs({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Eo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},os=class extends as{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ss=class extends rs{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cs=class extends rs{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ls=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/us.setFromMatrixColumn(e,0).length(),i=1/us.setFromMatrixColumn(e,1).length(),a=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fs,e,ps)}lookAt(e,t,n){let r=this.elements;return gs.subVectors(e,t),gs.lengthSq()===0&&(gs.z=1),gs.normalize(),ms.crossVectors(n,gs),ms.lengthSq()===0&&(Math.abs(n.z)===1?gs.x+=1e-4:gs.z+=1e-4,gs.normalize(),ms.crossVectors(n,gs)),ms.normalize(),hs.crossVectors(gs,ms),r[0]=ms.x,r[4]=hs.x,r[8]=gs.x,r[1]=ms.y,r[5]=hs.y,r[9]=gs.y,r[2]=ms.z,r[6]=hs.z,r[10]=gs.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=us.set(r[0],r[1],r[2]).length(),o=us.set(r[4],r[5],r[6]).length(),s=us.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ds.copy(this);let c=1/a,l=1/o,u=1/s;return ds.elements[0]*=c,ds.elements[1]*=c,ds.elements[2]*=c,ds.elements[4]*=l,ds.elements[5]*=l,ds.elements[6]*=l,ds.elements[8]*=u,ds.elements[9]*=u,ds.elements[10]*=u,t.setFromRotationMatrix(ds),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ya,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ya,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pn=ls,pn.prototype.isMatrix4=!0;var us=new q,ds=new ls,fs=new q(0,0,0),ps=new q(1,1,1),ms=new q,hs=new q,gs=new q,_s=new ls,vs=new ho,ys=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-G(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(G(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(G(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _s.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_s,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vs.setFromEuler(this),this.setFromQuaternion(vs,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER=`XYZ`;var bs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xs=0,Ss=new q,Cs=new ho,ws=new ls,Ts=new q,Es=new q,ec=new q,tc=new ho,nc=new q(1,0,0),rc=new q(0,1,0),ic=new q(0,0,1),ac={type:`added`},oc={type:`removed`},sc={type:`childadded`,child:null},cc={type:`childremoved`,child:null},lc=!0,uc=!0,dc=class e extends ro{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xs++}),this.uuid=so(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new ys,r=new ho,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ls},normalMatrix:{value:new J}}),this.matrix=new ls,this.matrixWorld=new ls,this.matrixAutoUpdate=lc,this.matrixWorldAutoUpdate=uc,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(nc,e)}rotateY(e){return this.rotateOnAxis(rc,e)}rotateZ(e){return this.rotateOnAxis(ic,e)}translateOnAxis(e,t){return Ss.copy(e).applyQuaternion(this.quaternion),this.position.add(Ss.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nc,e)}translateY(e){return this.translateOnAxis(rc,e)}translateZ(e){return this.translateOnAxis(ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ts.copy(e):Ts.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(Es,Ts,this.up):ws.lookAt(Ts,Es,this.up),this.quaternion.setFromRotationMatrix(ws),r&&(ws.extractRotation(r.matrixWorld),Cs.setFromRotationMatrix(ws),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ac),sc.child=e,this.dispatchEvent(sc),sc.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oc),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ac),sc.child=e,this.dispatchEvent(sc),sc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,ec),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,tc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return eo(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),lc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){eo(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),lc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return eo(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){eo(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),uc=e}};dc.DEFAULT_UP=new q(0,1,0);var fc=class extends dc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pc={type:`move`},mc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gc={h:0,s:0,l:0},_c={h:0,s:0,l:0};function vc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Y.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Y.workingColorSpace){return this.r=e,this.g=t,this.b=n,Y.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Y.workingColorSpace){if(e=co(e,1),t=G(t,0,1),n=G(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vc(i,r,e+1/3),this.g=vc(i,r,e),this.b=vc(i,r,e-1/3)}return Y.colorSpaceToWorking(this,r),this}setStyle(e,t=pa){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pa){let n=hc[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pa){return Y.workingToColorSpace(yc.copy(this),e),Math.round(G(yc.r*255,0,255))*65536+Math.round(G(yc.g*255,0,255))*256+Math.round(G(yc.b*255,0,255))}getHexString(e=pa){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Y.workingColorSpace){Y.workingToColorSpace(yc.copy(this),t);let n=yc.r,r=yc.g,i=yc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Y.workingColorSpace){return Y.workingToColorSpace(yc.copy(this),t),e.r=yc.r,e.g=yc.g,e.b=yc.b,e}getStyle(e=pa){Y.workingToColorSpace(yc.copy(this),e);let t=yc.r,n=yc.g,r=yc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gc),this.setHSL(gc.h+e,gc.s+t,gc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gc),e.getHSL(_c),gc.s===0&&(gc.h=_c.h),_c.s===0&&(_c.h=gc.h);let n=lo(gc.h,_c.h,t),r=lo(gc.s,_c.s,t),i=lo(gc.l,_c.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yc=new X;X.NAMES=hc;var bc=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new X(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xc=class extends dc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sc=new q,Cc=new q,wc=new q,Tc=new q,Ec=new q,el=new q,tl=new q,nl=new q,rl=new q,il=new q,al=new is,ol=new is,sl=new is,cl=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Sc.subVectors(e,t),r.cross(Sc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Sc.subVectors(r,t),Cc.subVectors(n,t),wc.subVectors(e,t);let a=Sc.dot(Sc),o=Sc.dot(Cc),s=Sc.dot(wc),c=Cc.dot(Cc),l=Cc.dot(wc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Tc)!==null&&Tc.x>=0&&Tc.y>=0&&Tc.x+Tc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Tc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Tc.x),s.addScaledVector(a,Tc.y),s.addScaledVector(o,Tc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return al.setScalar(0),ol.setScalar(0),sl.setScalar(0),al.fromBufferAttribute(e,t),ol.fromBufferAttribute(e,n),sl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(al,i.x),a.addScaledVector(ol,i.y),a.addScaledVector(sl,i.z),a}static isFrontFacing(e,t,n,r){return Sc.subVectors(n,t),Cc.subVectors(e,t),Sc.cross(Cc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sc.subVectors(this.c,this.b),Cc.subVectors(this.a,this.b),Sc.cross(Cc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ec.subVectors(r,n),el.subVectors(i,n),nl.subVectors(e,n);let s=Ec.dot(nl),c=el.dot(nl);if(s<=0&&c<=0)return t.copy(n);rl.subVectors(e,r);let l=Ec.dot(rl),u=el.dot(rl);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ec,a);il.subVectors(e,i);let f=Ec.dot(il),p=el.dot(il);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(el,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return tl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(tl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ec,a).addScaledVector(el,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ll=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,dl):dl.fromBufferAttribute(r,t),dl.applyMatrix4(e.matrixWorld),this.expandByPoint(dl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,dl),dl.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(yl),bl.subVectors(this.max,yl),pl.subVectors(e.a,yl),ml.subVectors(e.b,yl),hl.subVectors(e.c,yl),!wl(Cl,pl,ml,hl,bl)))return!1;gl.subVectors(ml,pl),_l.subVectors(hl,ml),vl.subVectors(pl,hl);let t=[0,-gl.z,gl.y,0,-_l.z,_l.y,0,-vl.z,vl.y,gl.z,0,-gl.x,_l.z,0,-_l.x,vl.z,0,-vl.x,-gl.y,gl.x,0,-_l.y,_l.x,0,-vl.y,vl.x,0];return wl(t,pl,ml,hl,bl)?(xl.crossVectors(gl,_l),t=[xl.x,xl.y,xl.z],wl(t,pl,ml,hl,bl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ul[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ul[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ul[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ul[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ul[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ul[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ul[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ul[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ul)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ul=[new q,new q,new q,new q,new q,new q,new q,new q],dl=new q,fl=new ll,pl=new q,ml=new q,hl=new q,gl=new q,_l=new q,vl=new q,yl=new q,bl=new q,xl=new q,Sl=new q,Cl=[1,0,0,0,1,0,0,0,1];function wl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sl.fromArray(e,a);let o=i.x*Math.abs(Sl.x)+i.y*Math.abs(Sl.y)+i.z*Math.abs(Sl.z),s=t.dot(Sl),c=n.dot(Sl),l=r.dot(Sl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Tl=new q,El=new K,eu=0,tu=class extends ro{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=va,this.updateRanges=[],this.gpuType=or,this.version=0,this._normalizationScale=e===void 0?void 0:fo(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXYZ(t,Tl.x,Tl.y,Tl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix4(e),this.setXYZ(t,Tl.x,Tl.y,Tl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyNormalMatrix(e),this.setXYZ(t,Tl.x,Tl.y,Tl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.transformDirection(e),this.setXYZ(t,Tl.x,Tl.y,Tl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?po(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mo(e,this.array):Math.round(e*t)}},nu=class extends tu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ru=class extends tu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},iu=class extends tu{constructor(e,t,n){super(new Float32Array(e),t,n)}},au=new ll,ou=new q,su=new q,cu=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?au.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ou.subVectors(e,this.center);let t=ou.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ou,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ou.copy(e.center).add(su)),this.expandByPoint(ou.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lu=0,uu=new ls,du=new dc,fu=new q,pu=new ll,mu=new ll,hu=new q,gu=new q,_u=new q,vu=class e extends ro{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=so(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ba(e)?ru:nu)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uu.makeRotationFromQuaternion(e),this.applyMatrix4(uu),this}rotateX(e){return uu.makeRotationX(e),this.applyMatrix4(uu),this}rotateY(e){return uu.makeRotationY(e),this.applyMatrix4(uu),this}rotateZ(e){return uu.makeRotationZ(e),this.applyMatrix4(uu),this}translate(e,t,n){return uu.makeTranslation(e,t,n),this.applyMatrix4(uu),this}scale(e,t,n){return uu.makeScale(e,t,n),this.applyMatrix4(uu),this}lookAt(e){return du.lookAt(e),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fu).negate(),this.translate(fu.x,fu.y,fu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new iu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ll);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pu.setFromBufferAttribute(n),this.morphTargetsRelative?(gu.addVectors(this.boundingBox.min,pu.min),_u.addVectors(this.boundingBox.max,pu.max),this.boundingBox.expandByPoint(gu),this.boundingBox.expandByPoint(_u)):(this.boundingBox.expandByPoint(pu.min),this.boundingBox.expandByPoint(pu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(pu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mu.setFromBufferAttribute(n),this.morphTargetsRelative?(gu.addVectors(pu.min,mu.min),_u.addVectors(pu.max,mu.max),pu.expandByPoint(gu),pu.expandByPoint(_u)):(pu.expandByPoint(mu.min),pu.expandByPoint(mu.max))}pu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hu.fromBufferAttribute(a,t),o&&(fu.fromBufferAttribute(e,t),hu.add(fu)),r=Math.max(r,n.distanceToSquared(hu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new tu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new tu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hu.fromBufferAttribute(e,t),hu.normalize(),e.setXYZ(t,hu.x,hu.y,hu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tu(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yu=new q,bu=new q,xu=new J,Su=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yu.subVectors(n,t).cross(bu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xu.getNormalMatrix(e),r=this.coplanarPoint(yu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cu=0,wu=class extends ro{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=so(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Su().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Tu=new q,Eu=new q,ed=new q,td=new q,nd=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tu.copy(this.origin).addScaledVector(this.direction,t),Tu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Eu.copy(e).add(t).multiplyScalar(.5),ed.copy(t).sub(e).normalize(),td.copy(this.origin).sub(Eu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ed),o=td.dot(this.direction),s=-td.dot(ed),c=td.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Eu).addScaledVector(ed,d),f}intersectSphere(e,t){if(e.radius<0)return null;Tu.subVectors(e.center,this.origin);let n=Tu.dot(this.direction),r=Tu.dot(Tu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,ae=k-ee*A,F=j-P*N,I=M-ee*N,L=F*ae-I*ie,oe=ne*I-re*F,R=ie*re-ae*ne;if(r){if(L<0||oe<0||R<0)return null}else if((L<0||oe<0||R<0)&&(L>0||oe>0||R>0))return null;let se=L+oe+R;if(se===0)return null;let ce=te*(L*D+oe*A+R*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rd=class extends wu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},id=new ls,ad=new nd,od=new cu,sd=new q,cd=new q,ld=new q,ud=new q,dd=new q,fd=new q,pd=new q,md=new K,hd=new K,gd=new K,_d=new is,vd=new is,yd=new q,bd=new q,xd=class extends dc{constructor(e=new vu,t=new rd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){vd.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_d.fromBufferAttribute(a[e],t),o?vd.addScaledVector(_d,r):vd.addScaledVector(_d.sub(n),r))}n.add(vd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),od.copy(n.boundingSphere),od.applyMatrix4(i),ad.copy(e.ray).recast(e.near),od.containsPoint(ad.origin)===!1&&(ad.intersectSphere(od,sd)===null||ad.origin.distanceToSquared(sd)>(e.far-e.near)**2)||(id.copy(i).invert(),ad.copy(e.ray).applyMatrix4(id),(n.boundingBox===null||ad.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ad)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Cd(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Cd(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Cd(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Cd(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Sd(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;bd.copy(s),bd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(bd);return c<n.near||c>n.far?null:{distance:c,point:bd.clone(),object:e}}function Cd(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cd),e.getVertexAttribute(`position`,c,ld),e.getVertexAttribute(`position`,l,ud);let u=Sd(e,t,n,r,cd,ld,ud,yd);if(u){let t=new q;cl.getBarycoord(yd,cd,ld,ud,t),i&&(e.getVertexAttribute(`uv`,s,md),e.getVertexAttribute(`uv`,c,hd),e.getVertexAttribute(`uv`,l,gd),u.uv=new K().addScaledVector(md,t.x).addScaledVector(hd,t.y).addScaledVector(gd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,md),e.getVertexAttribute(`uv1`,c,hd),e.getVertexAttribute(`uv1`,l,gd),u.uv1=new K().addScaledVector(md,t.x).addScaledVector(hd,t.y).addScaledVector(gd,t.z)),o&&(e.getVertexAttribute(`normal`,s,dd),e.getVertexAttribute(`normal`,c,fd),e.getVertexAttribute(`normal`,l,pd),u.normal=new q().addScaledVector(dd,t.x).addScaledVector(fd,t.y).addScaledVector(pd,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new q,materialIndex:0};cl.getNormal(cd,ld,ud,n.normal),u.face=n,u.barycoord=t}return u}var wd=class extends rs{constructor(e=null,t=1,n=1,r,i,a,o,s,c=xn,l=xn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Td=new cu,Ed=new K(.5,.5),ef=new q,tf=class{constructor(e=new Su,t=new Su,n=new Su,r=new Su,i=new Su,a=new Su){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ya,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Td.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Td.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Td)}intersectsSprite(e){return Td.center.set(0,0,0),Td.radius=.7071067811865476+Ed.distanceTo(e.center),Td.applyMatrix4(e.matrixWorld),this.intersectsSphere(Td)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ef.x=r.normal.x>0?e.max.x:e.min.x,ef.y=r.normal.y>0?e.max.y:e.min.y,ef.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ef)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nf=new ls,rf=class e{constructor(){this.coordinateSystem=ya,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];nf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new tf),n[e].setFromProjectionMatrix(nf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},af=class extends rs{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},of=class extends rs{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sf=class extends rs{constructor(e,t,n=ar,r,i,a,o=xn,s=xn,c,l=gr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cf=class extends sf{constructor(e,t=ar,n=301,r,i,a=xn,o=xn,s,c=gr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lf=class extends rs{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},uf=class e extends vu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new iu(c,3)),this.setAttribute(`normal`,new iu(l,3)),this.setAttribute(`uv`,new iu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},df=class e extends vu{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new iu(a,3)),this.setAttribute(`normal`,new iu(o,3)),this.setAttribute(`uv`,new iu(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ff=class e extends vu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new iu(u,3)),this.setAttribute(`normal`,new iu(d,3)),this.setAttribute(`uv`,new iu(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pf=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new ls;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(G(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(G(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mf=class extends pf{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hf=class extends mf{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gf(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _f=new q,vf=new q,yf=new gf,bf=new gf,xf=new gf,Sf=class extends pf{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(vf.subVectors(r[0],r[1]).add(r[0]),c=vf);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(_f.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=_f),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yf.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),bf.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),xf.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(yf.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),bf.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),xf.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(yf.calc(s),bf.calc(s),xf.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cf(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wf(e,t){let n=1-e;return n*n*t}function Tf(e,t){return 2*(1-e)*e*t}function Ef(e,t){return e*e*t}function ep(e,t,n,r){return wf(e,t)+Tf(e,n)+Ef(e,r)}function tp(e,t){let n=1-e;return n*n*n*t}function np(e,t){let n=1-e;return 3*n*n*e*t}function rp(e,t){return 3*(1-e)*e*e*t}function ip(e,t){return e*e*e*t}function ap(e,t,n,r,i){return tp(e,t)+np(e,n)+rp(e,r)+ip(e,i)}var op=class extends pf{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ap(e,r.x,i.x,a.x,o.x),ap(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sp=class extends pf{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ap(e,r.x,i.x,a.x,o.x),ap(e,r.y,i.y,a.y,o.y),ap(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cp=class extends pf{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lp=class extends pf{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},up=class extends pf{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ep(e,r.x,i.x,a.x),ep(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dp=class extends pf{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ep(e,r.x,i.x,a.x),ep(e,r.y,i.y,a.y),ep(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fp=class extends pf{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Cf(o,s.x,c.x,l.x,u.x),Cf(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},pp=Object.freeze({__proto__:null,ArcCurve:hf,CatmullRomCurve3:Sf,CubicBezierCurve:op,CubicBezierCurve3:sp,EllipseCurve:mf,LineCurve:cp,LineCurve3:lp,QuadraticBezierCurve:up,QuadraticBezierCurve3:dp,SplineCurve:fp}),mp=class extends pf{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new pp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new pp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},hp=class extends mp{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cp(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new up(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new op(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new fp([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mf(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gp=class extends hp{constructor(e){super(e),this.uuid=so(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new hp().fromJSON(n))}return this}};function _p(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=vp(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Tp(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return bp(a,o,n,s,c,l,0),o}function vp(e,t,n,r,i){let a;if(i===Sm(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ym(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ym(i/r|0,e[i],e[i+1],a);return a&&dm(a,a.next)&&(bm(a),a=a.next),a}function yp(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(dm(n,n.next)||um(n.prev,n,n.next)===0)){if(bm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function bp(e,t,n,r,i,a,o){if(!e)return;!o&&a&&rm(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Sp(e,r,i,a):xp(e))t.push(c.i,e.i,l.i),bm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Cp(yp(e),t),bp(e,t,n,r,i,a,2)):o===2&&wp(e,t,n,r,i,a):bp(yp(e),t,n,r,i,a,1);break}}}function xp(e){let t=e.prev,n=e,r=e.next;if(um(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&cm(i,s,a,c,o,l,m.x,m.y)&&um(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sp(e,t,n,r){let i=e.prev,a=e,o=e.next;if(um(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=am(p,m,t,n,r),v=am(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cm(s,u,c,d,l,f,y.x,y.y)&&um(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cm(s,u,c,d,l,f,b.x,b.y)&&um(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cm(s,u,c,d,l,f,y.x,y.y)&&um(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cm(s,u,c,d,l,f,b.x,b.y)&&um(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cp(e,t){let n=e;do{let r=n.prev,i=n.next.next;!dm(r,i)&&fm(r,n,n.next,i)&&gm(r,i)&&gm(i,r)&&(t.push(r.i,n.i,i.i),bm(n),bm(n.next),n=e=i),n=n.next}while(n!==e);return yp(n)}function wp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&lm(o,e)){let s=vm(o,e);o=yp(o,o.next),s=yp(s,s.next),bp(o,t,n,r,i,a,0),bp(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Tp(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=vp(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(om(o))}i.sort(Ep);for(let e=0;e<i.length;e++)n=em(i[e],n);return n}function Ep(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function em(e,t){let n=tm(e,t);if(!n)return t;let r=vm(n,e);return yp(r,r.next),yp(n,n.next)}function tm(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(dm(e,n))return n;do{if(dm(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&sm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);gm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&nm(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function nm(e,t){return um(e.prev,e,t.prev)<0&&um(t.next,e,e.next)<0}function rm(e,t,n,r){let i=e;do i.z===0&&(i.z=am(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,im(i)}function im(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function am(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function om(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function sm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function cm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&sm(e,t,n,r,i,a,o,s)}function lm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!hm(e,t)&&(gm(e,t)&&gm(t,e)&&_m(e,t)&&(um(e.prev,e,t.prev)||um(e,t.prev,t))||dm(e,t)&&um(e.prev,e,e.next)>0&&um(t.prev,t,t.next)>0)}function um(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function dm(e,t){return e.x===t.x&&e.y===t.y}function fm(e,t,n,r){let i=mm(um(e,t,n)),a=mm(um(e,t,r)),o=mm(um(n,r,e)),s=mm(um(n,r,t));return!!(i!==a&&o!==s||i===0&&pm(e,n,t)||a===0&&pm(e,r,t)||o===0&&pm(n,e,r)||s===0&&pm(n,t,r))}function pm(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function mm(e){return e>0?1:e<0?-1:0}function hm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function gm(e,t){return um(e.prev,e,e.next)<0?um(e,t,e.next)>=0&&um(e,e.prev,t)>=0:um(e,t,e.prev)<0||um(e,e.next,t)<0}function _m(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function vm(e,t){let n=xm(e.i,e.x,e.y),r=xm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ym(e,t,n,r){let i=xm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sm(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Cm=class{static triangulate(e,t,n=2){return _p(e,t,n)}},wm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Tm(e),Em(n,e);let a=e.length;t.forEach(Tm);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Em(n,t[e]);let o=Cm.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Tm(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Em(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var eh=class e extends vu{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=G(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new iu(a,3)),this.setAttribute(`uv`,new iu(o,2)),this.setAttribute(`normal`,new iu(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},th=class e extends vu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new iu(p,3)),this.setAttribute(`normal`,new iu(m,3)),this.setAttribute(`uv`,new iu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},nh=class e extends vu{constructor(e=new gp([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new iu(r,3)),this.setAttribute(`normal`,new iu(i,3)),this.setAttribute(`uv`,new iu(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;wm.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];wm.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=wm.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return rh(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function rh(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ih=class e extends vu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new iu(p,3)),this.setAttribute(`normal`,new iu(m,3)),this.setAttribute(`uv`,new iu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ah(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(sh(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(sh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function oh(e){let t={};for(let n=0;n<e.length;n++){let r=ah(e[n]);for(let e in r)t[e]=r[e]}return t}function sh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ch(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function lh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Y.workingColorSpace}var uh={clone:ah,merge:oh},dh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ph=class extends wu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dh,this.fragmentShader=fh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ah(e.uniforms),this.uniformsGroups=ch(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new is().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ls().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mh=class extends ph{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},hh=class extends wu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gh=class extends hh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return G(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return eo(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){eo(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},_h=class extends wu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=fa,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vh=class extends wu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xh=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sh=class extends xh{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:la,endingEnd:la}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ua:i=e,o=2*t-n;break;case da:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ua:a=e,s=2*n-t;break;case da:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ch=class extends xh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wh=class extends xh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Th=class extends xh{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tg(n,t,g,y,r);i[p]=Eh(x,o,_,b,m)}return i}};function Eh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function eg(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Eh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=eg(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ng=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yh(t,this.TimeBufferType),this.values=yh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yh(e.times,Array),values:yh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bh(e.settings)&&(n.settings={inTangents:yh(e.settings.inTangents,Array),outTangents:yh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Th(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case aa:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break;case ca:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bh(this.settings)&&(rg(this.settings.inTangents,e),rg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bh(this.settings)&&(ig(this.settings.inTangents,e),ig(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&xa(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===sa,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ig(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ng.prototype.ValueTypeName=``,ng.prototype.TimeBufferType=Float32Array,ng.prototype.ValueBufferType=Float32Array,ng.prototype.DefaultInterpolation=oa;var ag=class extends ng{constructor(e,t,n){super(e,t,n)}};ag.prototype.ValueTypeName=`bool`,ag.prototype.ValueBufferType=Array,ag.prototype.DefaultInterpolation=aa,ag.prototype.InterpolantFactoryMethodLinear=void 0,ag.prototype.InterpolantFactoryMethodSmooth=void 0;var og=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}};og.prototype.ValueTypeName=`color`;var sg=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}};sg.prototype.ValueTypeName=`number`;var cg=class extends xh{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ho.slerpFlat(i,0,a,c-o,a,c,s);return i}},lg=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cg(this.times,this.values,this.getValueSize(),e)}};lg.prototype.ValueTypeName=`quaternion`,lg.prototype.InterpolantFactoryMethodSmooth=void 0;var ug=class extends ng{constructor(e,t,n){super(e,t,n)}};ug.prototype.ValueTypeName=`string`,ug.prototype.ValueBufferType=Array,ug.prototype.DefaultInterpolation=aa,ug.prototype.InterpolantFactoryMethodLinear=void 0,ug.prototype.InterpolantFactoryMethodSmooth=void 0;var dg=class extends ng{constructor(e,t,n,r){super(e,t,n,r)}};dg.prototype.ValueTypeName=`vector`;var fg=new q,pg=new ho,mg=new q,hg=class extends dc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ls,this.projectionMatrix=new ls,this.projectionMatrixInverse=new ls,this.coordinateSystem=ya,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fg,pg,mg),mg.x===1&&mg.y===1&&mg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fg,pg,mg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fg,pg,mg),mg.x===1&&mg.y===1&&mg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fg,pg,mg.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},gg=new q,_g=new K,vg=new K,yg=class extends hg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gg.x,gg.y).multiplyScalar(-e/gg.z),gg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gg.x,gg.y).multiplyScalar(-e/gg.z)}getViewSize(e,t){return this.getViewBounds(e,_g,vg),t.subVectors(vg,_g)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bg=class extends hg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xg=-90,Sg=1,Cg=class extends dc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yg(xg,Sg,e,t);r.layers=this.layers,this.add(r);let i=new yg(xg,Sg,e,t);i.layers=this.layers,this.add(i);let a=new yg(xg,Sg,e,t);a.layers=this.layers,this.add(a);let o=new yg(xg,Sg,e,t);o.layers=this.layers,this.add(o);let s=new yg(xg,Sg,e,t);s.layers=this.layers,this.add(s);let c=new yg(xg,Sg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wg=class extends yg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Tg=`\\[\\]\\.:\\/`,Eg=RegExp(`[\\[\\]\\.:\\/]`,`g`),e_=`[^\\[\\]\\.:\\/]`,t_=`[^`+Tg.replace(`\\.`,``)+`]`,n_=`((?:WC+[\\/:])*)`.replace(`WC`,e_),r_=`(WCOD+)?`.replace(`WCOD`,t_),i_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,e_),a_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,e_),o_=RegExp(`^`+n_+r_+i_+a_+`$`),s_=[`material`,`materials`,`bones`,`map`],c_=[`__proto__`,`constructor`,`prototype`],l_=class{constructor(e,t,n){let r=n||u_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},u_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Eg,``)}static parseTrackName(e){let t=o_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);s_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(c_.includes(r)||c_.includes(n.objectIndex)||c_.includes(i)||c_.includes(a)){W(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){W(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};u_.Composite=l_,u_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},u_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},u_.prototype.GetterByBindingType=[u_.prototype._getValue_direct,u_.prototype._getValue_array,u_.prototype._getValue_arrayElement,u_.prototype._getValue_toArray],u_.prototype.SetterByBindingTypeAndVersioning=[[u_.prototype._setValue_direct,u_.prototype._setValue_direct_setNeedsUpdate,u_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[u_.prototype._setValue_array,u_.prototype._setValue_array_setNeedsUpdate,u_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[u_.prototype._setValue_arrayElement,u_.prototype._setValue_arrayElement_setNeedsUpdate,u_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[u_.prototype._setValue_fromArray,u_.prototype._setValue_fromArray_setNeedsUpdate,u_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d_=new ls,f_=class{constructor(e,t,n=0,r=1/0){this.ray=new nd(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):W(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return d_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(d_),this}intersectObject(e,t=!0,n=[]){return m_(e,this,n,t),n.sort(p_),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)m_(e[r],this,n,t);return n.sort(p_),n}};function p_(e,t){return e.distance-t.distance}function m_(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)m_(r[e],t,n,!0)}}mn=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},mn.prototype.isMatrix2=!0;function h_(e,t,n,r){let i=g_(r);switch(n){case pr:return e*t;case vr:case yr:return e*t/i.components*i.byteLength;case br:case xr:return e*t*2/i.components*i.byteLength;case mr:return e*t*3/i.components*i.byteLength;case hr:case Sr:return e*t*4/i.components*i.byteLength;case Cr:case wr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Er:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ti:case ri:return Math.max(e,16)*Math.max(t,8)/4;case ei:case ni:return Math.max(e,8)*Math.max(t,8)/2;case ii:case ai:case si:case ci:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oi:case li:case ui:case di:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fi:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pi:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case mi:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case hi:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gi:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _i:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case yi:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case bi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xi:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Si:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ci:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case wi:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ti:case Ei:case ea:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ta:case na:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ra:case ia:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function g_(e){switch(e){case er:case tr:return{byteLength:1,components:1};case rr:case nr:case sr:return{byteLength:2,components:1};case cr:case lr:return{byteLength:2,components:4};case ar:case ir:case or:return{byteLength:4,components:1};case dr:case fr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function __(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function v_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},y_=class extends os{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new af(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new uf(5,5,5),i=new ph({name:`CubemapFromEquirect`,uniforms:ah(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=wn),new Cg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},b_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cg(1,10,null),this._boxMesh=new xd(new uf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=w_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=C_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function x_(e,t,n){return new y_(e,{minFilter:En,generateMipmaps:t,type:sr,colorSpace:ma,depthBuffer:n})}function S_(e,t,n){return new ph({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function C_(e){return S_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function w_(e){return S_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T_=256,E_=256,e1=512,t1=class{constructor(e){this._cubeMapGenerator=new b_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(uo(6/i),16),T_),o=Math.min(2*a,E_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=x_(a,!1,!1),n.texture.minFilter=wn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=n1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(uo(n),E_),e1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=x_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function n1(){return S_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Q={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},r1={basic:{uniforms:oh([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:oh([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:oh([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:oh([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:oh([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:oh([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:oh([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:oh([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:oh([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:oh([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:oh([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:oh([Q.common,Q.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:oh([Q.lights,Q.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};r1.physical={uniforms:oh([r1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var i1={r:0,b:0,g:0},a1=new ls,o1=new J;o1.set(-1,0,0,0,1,0,0,0,1);function s1(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new t1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(i1,lh(e)),n.buffers.color.setClear(i1.r,i1.g,i1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new xd(new uf(1,1,1),new ph({name:`BackgroundCubeMaterial`,uniforms:ah(r1.backgroundCube.uniforms),vertexShader:r1.backgroundCube.vertexShader,fragmentShader:r1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(o1),l.material.toneMapped=Y.getTransfer(i.colorSpace)!==ga,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xd(new th(2,2),new ph({name:`BackgroundMaterial`,uniforms:ah(r1.background.uniforms),vertexShader:r1.background.vertexShader,fragmentShader:r1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Y.getTransfer(i.colorSpace)!==ga,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function c1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=d(null),a=i,o=!1;function s(){return e.createVertexArray()}function c(t){return e.bindVertexArray(t)}function l(t){return e.deleteVertexArray(t)}function u(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let c=e.isInstancedMesh===!0?e.id:0,l=o[c];l===void 0&&(l={},o[c]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let f=u[a];return f===void 0&&(f=d(s()),u[a]=f),f}function d(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function f(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function p(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function m(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function _(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(n,r,i,a){m();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}_()}function b(){x(),o=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,s,l){let d=!1,m=u(n,s,i,r);a!==m&&(a=m,c(a.object)),(d=f(n,s,i,l))&&p(n,s,i,l),l!==null&&t.update(l,e.ELEMENT_ARRAY_BUFFER),(d||o)&&(o=!1,y(n,r,i,s),l!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(l).buffer))},reset:b,resetDefaultState:x,dispose:function(){b();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)l(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)l(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function l1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function u1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function d1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Su,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var f1=256,p1=3,m1=20,h1=256,g1=16,_1=3,v1=new q,y1=new X,b1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new b_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=v1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(y1));let h=new Cg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(f1,uo(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?f1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=x_(e,!1,!1),n=Math.log2(e)-p1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=x_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=S1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/g1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(h1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=C1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function x1(){return S_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function S1(){return S_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:g1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C1(){return S_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function w1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new y_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new b1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new b1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function T1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&eo(`WebGLRenderer: `+e+` extension not supported.`),t}}}function E1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ru:nu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function e0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function t0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function n0(e,t,n){let r=new WeakMap,i=new is;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new ss(g,m,h,u);_.type=or,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new K(m,h)},r.set(o,d);function f(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function r0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var i0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function a0(e,t,n,r,i,a){let o=new os(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new vu;u.setAttribute(`position`,new iu([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new iu([0,2,0,0,2,0],2));let d=new mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new xd(u,d),p=new bg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new os(t,n,{type:sr,depthBuffer:!1,stencilBuffer:!1}),c=new os(t,n,{type:sr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sf(t,n),a===!0&&(l.format=_r,l.type=ur)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Y.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=i0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var o0=new rs,s0=new sf(1,1),c0=new cf(1),l0=new ss,u0=new cs,d0=new af,f0=[],p0=[],m0=new Float32Array(16),h0=new Float32Array(9),g0=new Float32Array(4);function _0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=f0[i];if(a===void 0&&(a=new Float32Array(i),f0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function v0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function y0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function b0(e,t){let n=p0[t];n===void 0&&(n=new Int32Array(t),p0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function x0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function S0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v0(n,t))return;e.uniform2fv(this.addr,t),y0(n,t)}}function C0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(v0(n,t))return;e.uniform3fv(this.addr,t),y0(n,t)}}function w0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v0(n,t))return;e.uniform4fv(this.addr,t),y0(n,t)}}function T0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),y0(n,t)}else{if(v0(n,r))return;g0.set(r),e.uniformMatrix2fv(this.addr,!1,g0),y0(n,r)}}function E0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),y0(n,t)}else{if(v0(n,r))return;h0.set(r),e.uniformMatrix3fv(this.addr,!1,h0),y0(n,r)}}function ev(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),y0(n,t)}else{if(v0(n,r))return;m0.set(r),e.uniformMatrix4fv(this.addr,!1,m0),y0(n,r)}}function tv(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function nv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v0(n,t))return;e.uniform2iv(this.addr,t),y0(n,t)}}function rv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v0(n,t))return;e.uniform3iv(this.addr,t),y0(n,t)}}function iv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v0(n,t))return;e.uniform4iv(this.addr,t),y0(n,t)}}function av(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ov(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v0(n,t))return;e.uniform2uiv(this.addr,t),y0(n,t)}}function sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v0(n,t))return;e.uniform3uiv(this.addr,t),y0(n,t)}}function cv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v0(n,t))return;e.uniform4uiv(this.addr,t),y0(n,t)}}function lv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function uv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?lv(s0):o0,n.setTexture2D(t||a,i)}function dv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||u0,i)}function fv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?lv(c0):d0,n.setTextureCube(t||a,i)}function pv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||l0,i)}function mv(e){switch(e){case 5126:return x0;case 35664:return S0;case 35665:return C0;case 35666:return w0;case 35674:return T0;case 35675:return E0;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return rv;case 35669:case 35673:return iv;case 5125:return av;case 36294:return ov;case 36295:return sv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}function hv(e,t){e.uniform1fv(this.addr,t)}function gv(e,t){let n=_0(t,this.size,2);e.uniform2fv(this.addr,n)}function _v(e,t){let n=_0(t,this.size,3);e.uniform3fv(this.addr,n)}function vv(e,t){let n=_0(t,this.size,4);e.uniform4fv(this.addr,n)}function yv(e,t){let n=_0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bv(e,t){let n=_0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xv(e,t){let n=_0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sv(e,t){e.uniform1iv(this.addr,t)}function Cv(e,t){e.uniform2iv(this.addr,t)}function wv(e,t){e.uniform3iv(this.addr,t)}function Tv(e,t){e.uniform4iv(this.addr,t)}function Ev(e,t){e.uniform1uiv(this.addr,t)}function ey(e,t){e.uniform2uiv(this.addr,t)}function ty(e,t){e.uniform3uiv(this.addr,t)}function ny(e,t){e.uniform4uiv(this.addr,t)}function ry(e,t,n){let r=this.cache,i=t.length,a=b0(n,i),o;v0(r,a)||(e.uniform1iv(this.addr,a),y0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?lv(s0):o0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function iy(e,t,n){let r=this.cache,i=t.length,a=b0(n,i);v0(r,a)||(e.uniform1iv(this.addr,a),y0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||u0,a[e])}function ay(e,t,n){let r=this.cache,i=t.length,a=b0(n,i),o;v0(r,a)||(e.uniform1iv(this.addr,a),y0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?lv(c0):d0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function oy(e,t,n){let r=this.cache,i=t.length,a=b0(n,i);v0(r,a)||(e.uniform1iv(this.addr,a),y0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||l0,a[e])}function sy(e){switch(e){case 5126:return hv;case 35664:return gv;case 35665:return _v;case 35666:return vv;case 35674:return yv;case 35675:return bv;case 35676:return xv;case 5124:case 35670:return Sv;case 35667:case 35671:return Cv;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Ev;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return oy}}var cy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mv(t.type)}},ly=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sy(t.type)}},uy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dy=/(\w+)(\])?(\[|\.)?/g;function fy(e,t){e.seq.push(t),e.map[t.id]=t}function py(e,t,n){let r=e.name,i=r.length;for(dy.lastIndex=0;;){let a=dy.exec(r),o=dy.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fy(n,l===void 0?new cy(s,e,t):new ly(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new uy(s),fy(n,e)),n=e}}}var my=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);py(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hy(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gy=37297,_y=0;function vy(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var yy=new J;function by(e){Y._getMatrix(yy,Y.workingColorSpace,e);let t=`mat3( ${yy.elements.map(e=>e.toFixed(4))} )`;switch(Y.getTransfer(e)){case ha:return[t,`LinearTransferOETF`];case ga:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xy(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vy(e.getShaderSource(t),r)}return i}function Sy(e,t){let n=by(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Cy={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function wy(e,t){let n=Cy[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ty=new q;function Ey(){return Y.getLuminanceCoefficients(Ty),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ty.x.toFixed(4)}, ${Ty.y.toFixed(4)}, ${Ty.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function e2(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(r2).join(`
`)}function t2(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function n2(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function r2(e){return e!==``}function i2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function a2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function s2(e){return e.replace(o2,c2)}function c2(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return s2(n)}var l2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u2(e){return e.replace(l2,d2)}function d2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function f2(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var p2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function m2(e){return p2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var h2={302:`ENVMAP_MODE_REFRACTION`};function g2(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:h2[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var _2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v2(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:_2[e.combine]||`ENVMAP_BLENDING_NONE`}function y2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=m2(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=g2(n),d=v2(n),f=e2(n),p=t2(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(r2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(r2).join(`
`)).length>0&&(g+=`
`)):(h=[f2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(r2).join(`
`),g=[f2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:wy(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,Sy(`linearToOutputTexel`,n.outputColorSpace),Ey(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(r2).join(`
`)),o=s2(o),o=i2(o,n),o=a2(o,n),s=s2(s),s=i2(s,n),s=a2(s,n),o=u2(o),s=u2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hy(i,i.VERTEX_SHADER,v),x=hy(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xy(i,b,`vertex`),n=xy(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new my(i,m),w=n2(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_y++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var b2=0,x2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new S2(e),t.set(e,n)),n}},S2=class{constructor(e){this.id=b2++,this.code=e,this.usedTimes=0}};function C2(e){return e===1030||e===37490||e===36285}function w2(e,t,n,r,i,a){let o=new bs,s=new x2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,E,D,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=r1[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,te=!!b,ne=te&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,L=!!i.emissiveMap,oe=!!i.metalnessMap,R=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,z=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,Se=pe&&!!i.sheenRoughnessMap,B=!!i.specularMap,Ce=!!i.specularColorMap,V=!!i.specularIntensityMap,H=me&&!!i.transmissionMap,we=me&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,nt=!!i.extensions,rt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(rt=e.toneMapping);let it=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,at={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Y.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?it.length-1:null,envMapSize:ne?it[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:F,displacementMap:I,emissiveMap:L,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&C2(i.normalMap.format),metalnessMap:oe,roughnessMap:R,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:z,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:B,specularColorMap:Ce,specularIntensityMap:V,transmission:me,transmissionMap:H,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:L&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:z&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:B&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:H&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(F||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ee),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Y.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&Y.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=r1[t];n=uh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new y2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function T2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function E2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||E2),r.length>1&&r.sort(t||e4),i.length>1&&i.sort(t||e4)}}}function n4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t4,e.set(t,[i])):n>=r.length?(i=new t4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new X};break;case`SpotLight`:n={position:new q,direction:new q,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function i4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var a4=0;function o4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s4(e){let t=new r4,n=i4(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new q,a=new ls,o=new ls;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c4(e){let t=new s4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c4(e),t.set(n,[a])):r>=i.length?(a=new c4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,f4=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],p4=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],m4=new ls,h4=new q,g4=new q;function _4(e,t,n){let r=new tf,i=new K,a=new K,o=new is,s=new _h,c=new vh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ph({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:u4,fragmentShader:d4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new vu;m.setAttribute(`position`,new tu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new xd(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new os(i.x,i.y,{format:br,type:sr,minFilter:wn,magFilter:wn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new sf(i.x,i.y,or),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=gr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xn,d.map.depthTexture.magFilter=xn}else l.isPointLight?(d.map=new y_(i.x),d.map.depthTexture=new cf(i.x,ar)):(d.map=new os(i.x,i.y),d.map.depthTexture=new sf(i.x,i.y,ar)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=gr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=wn,d.map.depthTexture.magFilter=wn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xn,d.map.depthTexture.magFilter=xn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h4.setFromMatrixPosition(l.matrixWorld),e.position.copy(h4),g4.copy(e.position),g4.add(f4[t]),e.up.copy(p4[t]),e.lookAt(g4),e.updateMatrixWorld(),n.makeTranslation(-h4.x,-h4.y,-h4.z),m4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(m4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new os(i.x,i.y,{format:br,type:sr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v4(e,t){let n=new function(){let t=!1,n=new is,r=null,i=new is(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=no[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new is().fromArray(ee),re=new is().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),F(e.CULL_FACE),R(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function R(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:R,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?R(0):R(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Sa(`canvas`)}function v(e,t,n){let r=1,i=_e(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ha:Y.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&he(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{R(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[vn]:e.REPEAT,[yn]:e.CLAMP_TO_EDGE,[bn]:e.MIRRORED_REPEAT},ie={[xn]:e.NEAREST,[Sn]:e.NEAREST_MIPMAP_NEAREST,[Cn]:e.NEAREST_MIPMAP_LINEAR,[wn]:e.LINEAR,[Tn]:e.LINEAR_MIPMAP_NEAREST,[En]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&eo(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=xn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Sn:xn),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function I(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function L(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=L(n.start,r.width,4),c=L(t.start,r.width,4);n.start<=i+1&&a===c&&L(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function R(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=I(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Y.getPrimaries(Y.workingColorSpace),r=o.colorSpace===``?null:Y.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ge(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);F(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===_r,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&oe(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=h_(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=h_(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=_e(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=_e(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,o,s){if(o.image.length!==6)return;let c=I(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Y.getPrimaries(Y.workingColorSpace),r=o.colorSpace===``?null:Y.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ge(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(F(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===_r,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=_e(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ge(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Y.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function _e(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?R(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?R(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),F(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),F(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),F(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function b4(e,t){return{convert:function(n,r=``){let i,a=Y.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,C4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ph({vertexShader:x4,fragmentShader:S4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xd(new th(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w4=class extends ro{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new C4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new yg;T.viewport=new is;let E=new yg;E.viewport=new is;let D=[T,E],O=new wg,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new mc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new mc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new mc,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_r:gr,a=_.stencil?ur:ar);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new os(d.textureWidth,d.textureHeight,{format:hr,type:er,depthTexture:new sf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new os(f.framebufferWidth,f.framebufferHeight,{format:hr,type:er,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=oo*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new __;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new yg,o.layers.enable(n),o.viewport=new is,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new lf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},T4=new ls,E4=new J;E4.set(-1,0,0,0,1,0,0,0,1);function e3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function a(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function o(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function c(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function l(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function u(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function d(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function f(e,t){t.matcap&&(e.matcap.value=t.matcap)}function p(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,lh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,t,n,m,h){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?r(e,t):t.isMeshLambertMaterial?(r(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(r(e,t),l(e,t)):t.isMeshPhongMaterial?(r(e,t),c(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(r(e,t),u(e,t),t.isMeshPhysicalMaterial&&d(e,t,h)):t.isMeshMatcapMaterial?(r(e,t),f(e,t)):t.isMeshDepthMaterial?r(e,t):t.isMeshDistanceMaterial?(r(e,t),p(e,t)):t.isMeshNormalMaterial?r(e,t):t.isLineBasicMaterial?(i(e,t),t.isLineDashedMaterial&&a(e,t)):t.isPointsMaterial?o(e,t,n,m):t.isSpriteMaterial?s(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}}}function t3(e,t,n,r){let i={},a={};function o(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function s(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(t,n,r,i){if(u(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=p(i,!0);l(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function u(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)d(i[n],e,n)===!0&&(t=!0);return t}return d(i,r,a)}function d(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=p(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function m(t){let n=t.target;n.removeEventListener(`dispose`,m),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(e,n){let c=i[e.id];c===void 0&&(f(e),c=o(e),i[e.id]=c,e.addEventListener(`dispose`,m));let l=n.program;r.updateUBOMapping(e,l);let u=t.render.frame;a[e.id]!==u&&(s(e),a[e.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var n3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),r3=null;function i3(){return r3===null&&(r3=new wd(n3,16,16,br,sr),r3.name=`DFG_LUT`,r3.minFilter=wn,r3.magFilter=wn,r3.wrapS=yn,r3.wrapT=yn,r3.generateMipmaps=!1,r3.needsUpdate=!0),r3}var a3=class{constructor(e={}){let{canvas:t=Ca(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=er}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Sr,xr,yr]),g=new Set([er,ar,rr,ur,cr,lr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=pa;let j=0,M=0,N=null,P=-1,ee=null,te=new is,ne=new is,re=null,ie=new X(0),ae=0,F=t.width,I=t.height,L=1,oe=null,R=null,se=new is(0,0,F,I),ce=new is(0,0,F,I),le=!1,ue=new tf,de=new rf,fe=!1,pe=!1,me=new ls,he=new q,ge=new is,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return N===null?L:1}let z=n;function be(e,n){return t.getContext(e,n)}let xe,Se,B,Ce,V,H,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,gt,!1),t.addEventListener(`webglcontextrestored`,_t,!1),t.addEventListener(`webglcontextcreationerror`,vt,!1),z===null){let t=`webgl2`;if((z=be(t,e))===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}mt()}catch(e){throw t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),W(`WebGLRenderer: `+e.message),e}function mt(){xe=new T1(z),xe.init(),dt=new b4(z,xe),Se=new u1(z,xe,e,dt),B=new v4(z,xe),Se.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),Ce=new t0(z),V=new T2,H=new y4(z,xe,B,V,Se,dt,Ce),we=new w1(T),Te=new v_(z),ft=new c1(z,Te),Ee=new E1(z,Te,Ce,ft),et=new r0(z,Ee,Te,ft,Ce),ct=new n0(z,Se,H),at=new d1(V),tt=new w2(T,we,xe,Se,ft,at),nt=new e3(T,V),rt=new n4,it=new l4(xe),st=new s1(T,we,B,et,p,s),ot=new _4(T,et,Se),pt=new t3(z,Ce,Se,B),lt=new l1(z,xe,Ce),ut=new e0(z,xe,Ce),Ce.programs=tt.programs,T.capabilities=Se,T.extensions=xe,T.properties=V,T.renderLists=rt,T.shadowMap=ot,T.state=B,T.info=Ce}m!==1009&&(w=new a0(m,t.width,t.height,o,r,i));let ht=new w4(T,z);this.xr=ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){ht.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),B.viewport(te.copy(se).multiplyScalar(ye()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),B.scissor(ne.copy(ce).multiplyScalar(ye()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){B.setScissorTest(le=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){R=e},this.getClearColor=function(e){return e.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=st.getClearColor(),r=st.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,gt,!1),t.removeEventListener(`webglcontextrestored`,_t,!1),t.removeEventListener(`webglcontextcreationerror`,vt,!1),w!==null&&w.dispose(),st.dispose(),rt.dispose(),it.dispose(),H.dispose(),V.dispose(),we.dispose(),et.dispose(),Ee.dispose(),ft.dispose(),pt.dispose(),tt.dispose(),ht.dispose(),ht.removeEventListener(`sessionstart`,St),ht.removeEventListener(`sessionend`,Ct),wt.stop()};function gt(e){e.preventDefault(),Ta(`WebGLRenderer: Context Lost.`),E=!0}function _t(){Ta(`WebGLRenderer: Context Restored.`),E=!1;let e=Ce.autoReset,t=ot.enabled,n=ot.autoUpdate,r=ot.needsUpdate,i=ot.type;mt(),Ce.autoReset=e,ot.enabled=t,ot.autoUpdate=n,ot.needsUpdate=r,ot.type=i}function vt(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function yt(e){let t=e.target;t.removeEventListener(`dispose`,yt),function(e){(function(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&tt.releaseShaderCache(e)})(e),V.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ln(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Ee.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ft.setup(i,r,s,n,c);let h,g=lt;if(c!==null&&(h=Te.get(c),(g=ut).setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ye()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(xe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&at.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,an(e,t,r),e.side=0,e.needsUpdate=!0,an(e,t,r),e.side=2):an(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=it.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,(fe=at.init(this.clippingPlanes,pe))===!0&&at.setGlobalState(this.clippingPlanes,t),D!==null&&ot.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}xe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(){wt.stop()}function Ct(){wt.start()}let wt=new __;wt.setAnimationLoop(function(e){xt&&xt(e)}),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){xt=e,ht.setAnimationLoop(e),e===null?wt.stop():wt.start()},ht.addEventListener(`sessionstart`,St),ht.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ht.enabled===!0&&ht.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(t),t=ht.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=it.get(e,C.length),x.init(t),x.state.textureUnits=H.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):ue.setFromProjectionMatrix(me,ya,t.reversedDepth),pe=this.localClippingEnabled,fe=at.init(this.clippingPlanes,pe),b=rt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,T.sortObjects)}Tt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,R),(ve=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1)&&st.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&at.beginShadows();let i=x.state.shadowsArray;if(ot.render(i,e,t),fe===!0&&at.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)en(n,r,e,i[t]);ve&&st.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(b,e,n,n.viewport)}}else r.length>0&&en(n,r,e,t),ve&&st.render(e),Et(b,e,t)}N!==null&&M===0&&(H.updateMultisampleRenderTarget(N),H.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ft.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],H.setTextureUnits(x.state.textureUnits),fe===!0&&at.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=et.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=et.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&at.setGlobalState(T.clippingPlanes,n),r&&B.viewport(te.copy(r)),i.length>0&&tn(i,t,n),a.length>0&&tn(a,t,n),o.length>0&&tn(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function en(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=xe.has(`EXT_color_buffer_half_float`)||xe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new os(1,1,{generateMipmaps:!0,type:e?sr:er,minFilter:En,samples:Math.max(4,Se.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Y.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ve&&st.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&at.setGlobalState(T.clippingPlanes,r),tn(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),xe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nn(o,t,n,s,l,c)}}function nn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function rn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function an(e,t,n){t.isScene!==!0&&(t=_e);let r=V.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=tt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=we.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,yt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return cn(e,s),d}else s.uniforms=tt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=at.uniform),cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=rn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function on(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=an(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=my.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function cn(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ln(e,t,n,r,i){t.isScene!==!0&&(t=_e),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Y.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=we.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==ee)){let t=e===ee&&r.id===P;at.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==at.numPlanes||v.numIntersection!==at.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===rn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?on(r,t,i,s,h):an(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,he.setFromMatrixPosition(e.matrixWorld)),Se.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,H),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,H),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,H),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,H)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,H),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,H),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,H));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ct.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=i3()),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&un(j,k),a&&r.fog===!0&&nt.refreshFogUniforms(j,a),nt.refreshMaterialUniforms(j,r,L,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}my.upload(z,sn(v),j,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(my.upload(z,sn(v),j,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];pt.update(n,w),pt.bind(n,w)}}return w}function un(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,B.viewport(te),B.scissor(ne),B.setScissorTest(re),P=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(se).multiplyScalar(L).round(),ne.copy(ce).multiplyScalar(L).round(),re=le;if(n!==0&&(r=O),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(te),B.scissor(ne),B.setScissorTest(re),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1};function dn(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Se.textureFormatReadable(e.format),t.__typeReadable=Se.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=dn(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,dt.convert(c),dt.convert(l),a)}finally{B.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=B.getBoundFramebuffer(z.READ_FRAMEBUFFER);B.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=dn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,dt.convert(u),dt.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await to(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),B.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=dt.convert(t.format),_=dt.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,k),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,B.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ya}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Y._getDrawingBufferColorSpace(e),t.unpackColorSpace=Y._getUnpackColorSpace()}};function o3(e){let t=new xc,n=[],r=new ph({side:1,depthWrite:!1,vertexShader:`varying vec3 d; void main() { d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 d; void main() { vec3 v = normalize(d);
      float up = smoothstep(-1., 1., v.y); vec3 c = mix(vec3(.62, .63, .66), vec3(.86, .88, .93), up);
      c *= mix(1., .24, smoothstep(.62, .98, v.z)); c *= mix(1., .5, smoothstep(-.2, -.9, v.y)); gl_FragColor = vec4(c, 1.); }`}),i=new ih(40,32,16);t.add(new xd(i,r)),n.push(r,i);let a=(e,r,i,a,o=`#ffffff`,s=.5)=>{let c=new th(r,i),l=new ph({side:2,transparent:!0,depthWrite:!1,uniforms:{c:{value:new X(o).multiplyScalar(a)},s:{value:s}},vertexShader:`varying vec2 u; void main() { u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 u; uniform vec3 c; uniform float s; void main() { vec2 e = smoothstep(vec2(1.), vec2(1. - s), abs(u)); gl_FragColor = vec4(c, e.x * e.y); }`}),u=new xd(c,l);u.position.set(...e),u.lookAt(0,0,0),t.add(u),n.push(c,l)};a([0,26,4],40,22,5.2),a([-25,4,6],9,40,7.5,`#ffffff`,.7),a([26,3,1],18,38,3.4,`#f4f7ff`,.8),a([-18,8,-21],11,32,5.6,`#fffaf2`,.6),a([18,6,-21],11,32,4.8,`#f2f6ff`,.6),a([0,-4,-28],30,16,1.2,`#ffffff`,.8);for(let[e,r]of[[-13,.05],[14,.06]]){let i=new uf(3.4,40,.3),a=new rd({color:new X(r,r,r)}),o=new xd(i,a);o.position.set(e,0,20),o.lookAt(0,0,0),t.add(o),n.push(i,a)}let o=new b1(e),s=o.fromScene(t,.012,.1,100).texture;return o.dispose(),n.forEach(e=>e.dispose()),s}var s3=[[1.528665,0,1.088493,0,.868407,0,.631494,.074911],[.631494,.074911,.372824,.16906,.16906,.372824,.074911,.631494],[.074911,.631494,0,.868407,0,1.088493,0,1.528665]];function c3(e,t,n,r=5){let i=Math.max(.01,Math.min(n,Math.min(e,t)/2/1.5287)),a=[];s3.forEach(([e,t,n,o,s,c,l,u],d)=>{for(let f=+!!d;f<=r;f++){let d=f/r,p=1-d,m=p*p*p,h=3*p*p*d,g=3*p*d*d,_=d*d*d;a.push([(m*e+h*n+g*s+_*l)*i,(m*t+h*o+g*c+_*u)*i])}});let o=e/2,s=t/2,c=[],l=[...a].reverse();return l.forEach(([e,t])=>c.push(new K(o-e,s-t))),a.forEach(([e,t])=>c.push(new K(-o+e,s-t))),l.forEach(([e,t])=>c.push(new K(-o+e,-s+t))),a.forEach(([e,t])=>c.push(new K(o-e,-s+t))),c}var l3=(e,t,n,r)=>i=>c3(e-2*i,t-2*i,n-i,r);function u3(e,t){let n=[[]];t.forEach((e,r)=>{n.at(-1).push(e),e[2]&&r&&r<t.length-1&&n.push([e])});let r=[],i=[],a=[];for(let t of n){let n=t.map(([t,n])=>e(t).map(e=>[e.x,e.y,n])),o=n[0].length,s=r.length/3;n.forEach((e,t)=>e.forEach((a,s)=>{r.push(...a);let c=e[(s+o-1)%o],l=e[(s+1)%o],u=n[Math.max(0,t-1)][s],d=n[Math.min(n.length-1,t+1)][s],f=[l[0]-c[0],l[1]-c[1],l[2]-c[2]],p=[d[0]-u[0],d[1]-u[1],d[2]-u[2]],m=[f[1]*p[2]-f[2]*p[1],f[2]*p[0]-f[0]*p[2],f[0]*p[1]-f[1]*p[0]],h=Math.hypot(...m)||1;i.push(m[0]/h,m[1]/h,m[2]/h)}));for(let e=0;e<n.length-1;e++)for(let t=0;t<o;t++){let n=(t+1)%o,r=s+e*o+t,i=s+e*o+n,c=r+o,l=i+o;a.push(r,i,l,r,l,c)}}return d3(r,i,a)}function d3(e,t,n){let r=new vu;return r.setAttribute(`position`,new tu(new Float32Array(e),3)),r.setAttribute(`normal`,new tu(new Float32Array(t),3)),r.setIndex(n),r}function f3(e,t,n=!1,r=[]){let i=new gp(e);r.forEach(e=>i.holes.push(new hp(e)));let a=new nh(i),o=a.attributes.position,s=a.attributes.uv,c=e.map(e=>e.x),l=e.map(e=>e.y),u=Math.min(...c),d=Math.min(...l),f=Math.max(...c)-u,p=Math.max(...l)-d;for(let e=0;e<o.count;e++){let t=(o.getX(e)-u)/f;s.setXY(e,n?1-t:t,(o.getY(e)-d)/p)}if(n){a.index.array.reverse();let e=a.attributes.normal;for(let t=0;t<e.count;t++)e.setZ(t,-1)}return a.translate(0,0,t),a}function p3(e,t,n,r,i=.25,a=3){let o=l3(e,t,n,a),s=Math.min(i,r*.9);return[u3(o,[[0,0],[0,r-s,1],[s*.3,r-s*.3],[s,r]]),f3(o(s),r)]}function m3(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new of(r);return i.colorSpace=pa,i.anisotropy=8,i}function h3(e){let t=e;return()=>((t=t*16807%0x7fffffff)&0xfffff)/0xfffff}var g3=(e,t,n,r,i)=>{e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,7),e.fill()},_3=(e,t)=>m3(512,512,n=>{n.translate(256,256),n.rotate(t),g3(n,0,0,256,`#050507`);let r=n.createRadialGradient(0,0,40,0,0,236);r.addColorStop(0,`#07080c`),r.addColorStop(.42,`#0b0c12`),r.addColorStop(.62,`#17181f`),r.addColorStop(.7,`#0a0a0d`),r.addColorStop(.86,`#1b1c21`),r.addColorStop(1,`#070708`),g3(n,0,0,236,r);for(let[e,t,r]of[[226,.16,2],[196,.1,1.5],[186,.22,2],[150,.16,1.5],[128,.26,2.5],[96,.18,1.5]])n.strokeStyle=`rgba(190,200,220,${t})`,n.lineWidth=r,n.beginPath(),n.arc(0,0,e,0,7),n.stroke();let i=(e,t,r,i,a)=>{let o=n.createRadialGradient(e,t,0,e,t,r);o.addColorStop(0,i),o.addColorStop(1,`rgba(0,0,0,0)`),n.globalAlpha=a,g3(n,e,t,r,o),n.globalAlpha=1};n.save(),n.beginPath(),n.arc(0,0,126,0,7),n.clip(),n.globalCompositeOperation=`lighter`,i(-46,52,96,e,.85),i(52,-58,74,`#2b6b8f`,.5),i(20,78,60,`#7a3a86`,.45),n.restore();let a=n.createRadialGradient(0,0,6,0,0,62);a.addColorStop(0,`#000`),a.addColorStop(.72,`#020204`),a.addColorStop(1,`rgba(8,8,12,0)`),g3(n,0,0,62,a),n.globalCompositeOperation=`lighter`,i(-26,-34,22,`#b9d4ff`,.95),i(-27,-35,8,`#ffffff`,1),i(30,38,13,`#8f7bd0`,.8)}),v3=()=>m3(256,256,e=>{let t=e.createRadialGradient(128,128,8,128,128,126);t.addColorStop(0,`#fff7dc`),t.addColorStop(.35,`#f5e3b0`),t.addColorStop(.75,`#f3efe6`),t.addColorStop(1,`#d9d7d2`),g3(e,128,128,128,t);for(let t=14;t<124;t+=8)e.strokeStyle=`rgba(120,104,70,${.12+(t%16?.05:.1)})`,e.lineWidth=2,e.beginPath(),e.arc(128,128,t,0,7),e.stroke();e.fillStyle=`rgba(226,178,72,.62)`;for(let t=-1;t<2;t++)for(let n=-1;n<2;n++)e.fillRect(128+n*24-9,128+t*24-9,18,18)}),y3=(e=`0,0,0`,t=1,n=.2)=>m3(128,128,r=>{let i=r.createRadialGradient(64,64,64*n,64,64,64);i.addColorStop(0,`rgba(${e},${t})`),i.addColorStop(.5,`rgba(${e},${t*.42})`),i.addColorStop(1,`rgba(${e},0)`),r.fillStyle=i,r.fillRect(0,0,128,128)}),b3=(e,t,n,r)=>m3(e*12,t*12,i=>{let a=e*12,o=t*12,s=h3(r);i.fillStyle=`#14181c`,i.fillRect(0,0,a,o),i.strokeStyle=`rgba(120,150,140,.16)`,i.lineWidth=1.4;for(let e=0;e<90;e++){let e=s()*a,t=s()*o;i.beginPath(),i.moveTo(e,t);for(let n=0;n<4;n++)n%2?e+=(s()-.5)*120:t+=(s()-.5)*120,i.lineTo(e,t);i.stroke()}for(let e=0;e<a*o/420;e++){let e=s()*a,t=s()*o,n=s()>.5,r=6+s()*5,c=3+s()*2.4;i.fillStyle=s()>.45?`#8d7a5c`:`#4a4540`,i.fillRect(e,t,n?c:r,n?r:c),i.fillStyle=`#c9ccd0`,n?(i.fillRect(e,t,c,1.6),i.fillRect(e,t+r-1.6,c,1.6)):(i.fillRect(e,t,1.6,c),i.fillRect(e+r-1.6,t,1.6,c))}let c=(e,t,n,r,a,o=``,s=0)=>{if(i.fillStyle=`rgba(0,0,0,.5)`,i.fillRect(e-2,t-2,n+6,r+6),i.fillStyle=a,i.fillRect(e,t,n,r),i.strokeStyle=`rgba(255,255,255,.12)`,i.strokeRect(e+.5,t+.5,n-1,r-1),o){i.fillStyle=`rgba(214,218,224,.82)`,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`600 ${s}px Inter, Arial, sans-serif`,i.fillText(o,e+n/2,t+r/2-s*.2),i.font=`400 ${s*.24}px monospace`,i.fillStyle=`rgba(170,176,184,.6)`;for(let a=0;a<3;a++)i.fillText(`0123456789ABCDEFGH`.slice(a*3,a*3+11),e+n/2,t+r/2+s*(.62+a*.3))}},l=Math.min(a*.62,o*.3);c(a*.16,o*.36,l,l*1.04,`#1c1d21`,n,l*.24);for(let[e,t,n,r]of[[.12,.06,.34,.1],[.55,.05,.3,.16],[.1,.2,.26,.12],[.46,.24,.4,.08],[.14,.72,.3,.11],[.54,.7,.32,.16],[.18,.87,.5,.08]]){let s=i.createLinearGradient(e*a,t*o,(e+n)*a,(t+r)*o);s.addColorStop(0,`#a9adb3`),s.addColorStop(.5,`#d6d9dd`),s.addColorStop(1,`#94989f`),i.fillStyle=`rgba(0,0,0,.5)`,i.fillRect(e*a-2,t*o-2,n*a+5,r*o+5),i.fillStyle=s,i.fillRect(e*a,t*o,n*a,r*o),i.fillStyle=`rgba(40,44,50,.32)`;for(let s=0;s<9;s++)i.fillRect(e*a+n*a*(.08+.1*s),t*o+r*o*.72,3,3)}for(let[e,t]of[[.72,.4],[.72,.5],[.72,.6],[.1,.66]]){c(e*a,t*o,a*.17,o*.034,`#0c0d0f`),i.fillStyle=`#d9b45a`;for(let n=0;n<11;n++)i.fillRect(e*a+4+n*a*.0146,t*o+3,2,3),i.fillRect(e*a+4+n*a*.0146,t*o+o*.034-6,2,3)}}),x3=(e,t,n)=>m3(e*12,t*12,r=>{let i=e*12,a=t*12,o=r.createLinearGradient(0,0,i,a);o.addColorStop(0,`#2a2b2f`),o.addColorStop(.5,`#212226`),o.addColorStop(1,`#2c2d31`),r.fillStyle=o,r.fillRect(0,0,i,a),r.strokeStyle=`rgba(255,255,255,.05)`,r.lineWidth=3,r.strokeRect(9,9,i-18,a-18),r.fillStyle=`rgba(226,228,232,.74)`,r.textAlign=`left`,r.font=`600 25px Inter, Arial, sans-serif`,r.save(),r.translate(i*.5,a*.3),r.fillText(`Li-ion`,-i*.36,0),r.font=`400 13px Inter, Arial, sans-serif`,r.fillStyle=`rgba(210,214,220,.5)`,[n,`Rechargeable battery`,`Do not disassemble, crush, puncture,`,`heat or burn.`].forEach((e,t)=>r.fillText(e,-i*.36,26+t*18)),r.strokeStyle=`rgba(210,214,220,.5)`,r.lineWidth=2;for(let e=0;e<4;e++)r.strokeRect(-i*.36+e*34,112,24,24);r.fillStyle=`rgba(210,214,220,.42)`;let s=h3(7);for(let e=0;e<46;e++)r.fillRect(-i*.36+e*4,152,s()*3+.6,20);r.restore()}),S3=()=>m3(768,768,e=>{e.translate(384,384),g3(e,0,0,380,`#1b1c1f`);for(let t=214;t<330;t+=5.4)e.strokeStyle=t%10.8<5.4?`#c9814a`:`#a8632f`,e.lineWidth=4,e.beginPath(),e.arc(0,0,t,0,7),e.stroke(),e.strokeStyle=`rgba(255,214,170,.55)`,e.lineWidth=1,e.beginPath(),e.arc(0,0,t-1,-2.4,-.9),e.stroke();g3(e,0,0,206,`#26272b`),g3(e,0,0,200,`#1d1e22`);for(let t=0;t<18;t++)e.save(),e.rotate(t*Math.PI/9),e.fillStyle=t%2?`#8f9399`:`#7d8187`,e.beginPath(),e.arc(0,0,372,-.15,.15),e.arc(0,0,344,.15,-.15,!0),e.fill(),e.restore()});function C3(e,t,n,r,i){let{w:a,h:o}=e,s=-a/2+3,c=a/2-3,l=o/2-3,u=-o/2+3,d=[],f=(e,t,n)=>{let r=e6(e,t,n);return d.push(r),r},p=(e,t=`#b9bdc3`,n=.3)=>r.mat(e,{color:t,metalness:1,roughness:n}),m=(e,t=`#17181b`,n=.5)=>r.mat(e,{color:t,metalness:.2,roughness:n}),h=(e,t,n,i,a,o,s,c,l,u=l,d=.3)=>{let[f,p]=p3(i,a,c,s,d);r.put(e.g,f,l,t+i/2,n+a/2,o),r.put(e.g,p,u,t+i/2,n+a/2,o),r.put(e.g,f3(c3(i,a,c),0,!0),l,t+i/2,n+a/2,o)},g=e.uni?46:e.isla?36:31,_=e.uni?40:e.isla?37:32,v=c-g,y=l-_-(e.uni?2:1),b=e.d-3.6;{let e=f(`frontal`,[0,10,26],[4,l-3,1]),t=p(e,`#a4a8ae`),n=m(e);h(e,-13,l-7.6,26,6.6,i+b-1.4,1.5,1.4,n);for(let[n,a]of[[-8.6,2],[-3.4,1.3],[1.4,1.3],[8,2.5]]){let o=new ff(a+.5,a+.5,.8,32);o.rotateX(Math.PI/2),r.put(e.g,o,t,n,l-4.3,i+b+.3),r.put(e.g,new df(a,32),r.mat(e,{map:r.keep(_3(`#3a3f8f`,n)),roughness:.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.5}),n,l-4.3,i+b+.72)}}{let t=e.uni,n=e.isla&&!t,l=f(`bateria`,[0,0,30],[n?a*.2:4,-o*.08,i+b]),d=u+(t?13:19),g=t?p(l,`#9a9ea4`,.34):m(l,`#1d1e21`,.42);(t?[[s,d,c-s,o*.47],[s+24,d+o*.47-6,c-s-24,22]]:n?[[s,d,c-s,o*.28],[2,d+o*.28-6,c-2,y-2-d-o*.28+6]]:[[-9.5,d-3,c+9.5,o*.6]]).forEach(([e,t,n,a],o)=>{let s=r.mat(l,{map:r.keep(x3(Math.round(n),Math.round(a),o?``:`3.85 V`)),roughness:.48,metalness:.1,clearcoat:.25,clearcoatRoughness:.5});h(l,e,t,n,a,i+.3,b-.7-o*.02,2.2,g,s,.5)}),t||h(l,n?0:-9,y-(n?9:14),5,4,i+b-.6,.5,.6,r.mat(l,{color:`#c08a3a`,roughness:.5,metalness:.4}))}{let a=f(`placa`,[e.uni?-2:-4,0,16],[s+12,e.uni?l-22:o*.16,i+b]),u=e.uni?c-s-g-1:e.isla?31:21,d=e.uni?50:e.isla?o*.47:o*.6,p=l-9-d,_=m(a,`#101a18`,.55),v=r.mat(a,{map:r.keep(b3(Math.round(u),Math.round(d),n,11+t.length)),roughness:.42,metalness:.35,clearcoat:.2});h(a,s,p,u,d,i+.6,1,1.4,_),h(a,s+.8,p+.8,u-1.6,d-1.6,i+1.8,1.2,1.2,_,v,.15)}{let t=f(`camaras`,[7,0,20],[v+g/2,y+_/2,i+b]),n=p(t,`#c3c6cb`,.22),s=m(t,`#101114`);h(t,v,y,g,_,i+.2,1.4,4.5,n),e.lentes.forEach(([e,c,l],u)=>{let d=a/2-e,f=o/2-c,p=new ff(l*.92,l*.98,b-1.6,48);p.rotateX(Math.PI/2),r.put(t.g,p,s,d,f,i+1.4+(b-1.6)/2);let m=l*1.36,[h,g]=p3(m,m,1.6,.5,.15);r.put(t.g,[h,g],n,d,f,i+b-.3);let _=new df(l*.8,40);_.rotateY(Math.PI),r.put(t.g,_,r.mat(t,{map:r.keep(_3(`#2c4a9a`,u)),roughness:.2,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.5}),d,f,i-.02+.1)})}let x=u+(e.uni?.6:6.4);{let t=f(`haptico`,[-6,-6,16],[s+11,x+5,i+b]);h(t,s+.6,x,e.uni?17:23.5,10.6,i+.3,b-1.4,1,p(t,`#d3d6da`,.2),void 0,.35),h(t,s+3,x+3,e.uni?10:14,4,i+b-1.1,.12,.4,m(t,`#3b3d42`,.4))}{let t=f(`altavoz`,[7,-8,14],[c-12,u+7,i+b]);h(t,c-(e.uni?21:25),u+.6,e.uni?21:24.5,e.uni?11.4:16,i+.3,b-1.6,1.8,m(t,`#24262a`,.36)),h(t,c-(e.uni?18:21),u+3,12,e.uni?6:8,i+b-1.3,.3,1,p(t,`#8f949b`,.3))}{let t=f(`conector`,[0,-15,10],[0,u+2,i+2.6]),n=p(t,`#c9ccd1`,.24);h(t,-5.4,u-.6,10.8,e.uni?7:8,i+.6,3,1.3,n),h(t,-14,u+6.2,28,2.2,i+.3,.3,.5,r.mat(t,{color:`#b77f33`,roughness:.5,metalness:.4}))}{let t=f(`iman`,[0,0,e.uni||!e.isla?-26:-2],[-19,e.uni?-18:0,i]),n=e.uni?o/2-91:0,a=r.mat(t,{map:r.keep(S3()),roughness:.38,metalness:.55,clearcoat:.2}),s=new df(27,72);s.rotateY(Math.PI),r.put(t.g,new df(27,72),a,0,n,i-.02),r.put(t.g,s,a,0,n,i-.3)}return d}function w3(e){"@babel/helpers - typeof";return w3=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},w3(e)}function T3(e,t){if(w3(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(w3(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function E3(e){var t=T3(e,`string`);return w3(t)==`symbol`?t:t+``}function $(e,t,n){return(t=E3(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var e6=(e,t,n)=>({id:e,g:new fc,a:new q(...t),ancla:new q(...n),mats:[]}),t6=class{constructor(){$(this,`bin`,[])}keep(e){return this.bin.push(e),e}mat(e,t){let n=this.keep(new gh(t));return e&&e.mats.push(n),n}put(e,t,n,r=0,i=0,a=0){return(Array.isArray(t)?t:[t]).map(t=>{let o=new xd(this.keep(t),n);return o.position.set(r,i,a),e.add(o),o})[0]}},n6=`M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09z|M15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z`;function r6(e,t){let n=(e*e+t*t)/2/t,r=new ih(n,56,10,0,Math.PI*2,0,Math.asin(e/n));r.rotateX(Math.PI/2),r.translate(0,0,t-n);let i=r.attributes.position,a=r.attributes.uv;for(let t=0;t<i.count;t++)a.setXY(t,.5+i.getX(t)/e/2,.5+i.getY(t)/e/2);return r}function i6(e){let t=e.slice(1,-1).replace(`c`,` `).match(/-?(?:\d+\.\d+|\.\d+|\d+)/g).map(Number),n=[],[r,i]=t;for(let e=2;e+5<t.length;e+=6){let[a,o,s,c,l,u]=t.slice(e,e+6);for(let e=1;e<=8;e++){let t=e/8,d=1-t;n.push(new K(r+3*d*d*t*a+3*d*t*t*s+t*t*t*l,-(i+3*d*d*t*o+3*d*t*t*c+t*t*t*u)))}r+=l,i+=u}return n.filter((e,t)=>!t||e.distanceTo(n[t-1])>.02)}function a6(e,t,n){let r=new t6,i=new fc,{w:a,h:o,d:s,R:c}=e,l=s/2,u=l3(a,o,c),d=e.canto.brillo<.2,f=e6(`chasis`,[0,0,e.uni||!e.isla?-8:-24],[a*.5,-o*.36,0]),p=e6(`pantalla`,[0,0,104],[0,o*.1,l]),m=e6(`trasera`,[0,0,-46],[0,-o*.2,-l]),h=e.uni||!e.isla,g=r.mat(f,{color:e.canto.color,metalness:1,roughness:e.canto.brillo,envMapIntensity:d?1.05:1.15}),_=r.mat(f,{color:`#0a0a0c`,roughness:.6,metalness:.2}),v=e.uni?[[4.2,-l],[3.2,-l+.03],[2.2,-l+.3],[1.25,-l+.85],[.55,-l+1.6],[.12,-l+2.6],[0,-l+3.7],[0,l-2.5],[.1,l-1.6],[.34,l-.9],[.66,l-.42],[.98,l-.18,1],[1.25,l-.5]]:[[1.3,-l+.4],[1,-l+.14,1],[.62,-l+.16],[.2,-l+.4],[0,-l+.85],[0,l-.85],[.2,l-.4],[.62,l-.16],[1,l-.14,1],[1.3,l-.4]];r.put(f.g,u3(u,v),g);let y=r.mat(f,{color:`#8d9197`,metalness:1,roughness:.42,side:2}),b=-l+(h?1.5:1.15);r.put(f.g,u3(l3(a,o,c),[[2.1,b],[2.1,l-.5,1],[1.2,l-.45]]),y).scale.set(1,1,1),r.put(f.g,f3(c3(a-4.2,o-4.2,c-2.1),b,!1,h?[Array.from({length:64},(t,n)=>new K(28.5*Math.cos(-n/32*Math.PI),(e.uni?o/2-91:0)+28.5*Math.sin(-n/32*Math.PI)))]:[]),y);let x=e=>{let t=new fc;return t.rotation.y=Math.PI,t.position.z=-l,e.g.add(t),t},S=e=>e-a/2,C=e=>o/2-e,w=x(f),T=h?x(m):w,E=h?m:f,D=(t,n,i)=>r.mat(t,{color:n,roughness:Math.max(.3,i),metalness:e.uni?.25:0,clearcoat:i<.2?1:.22,clearcoatRoughness:i<.2?.035:.4,envMapIntensity:.96}),O=D(E,e.tapa.color,e.tapa.mate),k=r.mat(E,{color:new X(e.tapa.color).multiplyScalar(e.tapa.mate<.2?.93:.97),metalness:e.tapa.mate<.2?.75:.55,roughness:.12,envMapIntensity:1.1}),A=o/2;if(e.vidrio){let{x:t,y:n,r:i}=e.vidrio,s=a-2*t,l=o-n-t,u=C(n+l/2);A=n+l*.43,r.put(w,f3(c3(a-8.4,o-8.4,c-4.2),.001),g);let d=r.mat(f,{color:new X(e.canto.color).multiplyScalar(.42),roughness:.7,metalness:.4});r.put(w,f3(c3(s+.5,l+.5,i+.25),.012),d,0,u),r.put(T,f3(c3(s,l,i),.024),O,0,u);let p=r.mat(m,{color:`#2a2b2f`,roughness:.8,side:2});r.put(T,f3(c3(s,l,i),-.6),p,0,u)}else if(r.put(T,u3(l3(a,o,c),[[1.06,-.75],[1.08,-.12],[1.22,-.02],[1.5,0],[2.2,0]]),O),r.put(T,f3(c3(a-4.4,o-4.4,c-2.2),0),O),h){let e=r.mat(m,{color:`#26272b`,roughness:.75,side:2});r.put(T,f3(c3(a-4,o-4,c-2),-.8),e)}n6.split(`|`).forEach(t=>r.put(T,f3(i6(t).map(e=>new K((e.x-12)*.78,(e.y+12)*.78)),.03+(e.vidrio?.024:0)),k,0,C(A)));let{modulo:j}=e,M=h&&!e.uni?T:w,N=h&&!e.uni?m:f,P=new fc;P.position.set(S(j.x+j.w/2),C(j.y+j.h/2),0),M.add(P);let ee=e.uni?g:D(N,new X(e.tapa.color).multiplyScalar(.985).getStyle(),j.mate),te=l3(j.w,j.h,j.r),ne=e.uni?2.6:1.5;r.put(P,u3(te,[[-ne,.002],[-ne*.55,.06],[-ne*.2,j.alto*.2],[0,j.alto*.5],[.06,j.alto*.78],[.3,j.alto*.95],[.8,j.alto]]),ee),r.put(P,f3(te(.8),j.alto),ee);let re=r.keep(new rd({map:r.keep(y3(`8,10,18`,.62,.55)),transparent:!0,depthWrite:!1})),ie=r.mat(N,{color:e.canto.color,metalness:1,roughness:d?.1:.24,envMapIntensity:1.15}),ae=r.mat(N,{color:`#08080a`,roughness:.34,metalness:.3}),F=(e,t)=>[S(e)-P.position.x,C(t)-P.position.y],I=e.uni?1.75:e.isla?1.95:1.35;e.lentes.forEach(([e,t,n],i)=>{let[a,o]=F(e,t),s=new fc;s.position.set(a,o,j.alto),P.add(s);let c=r.put(s,new th(n*2.72,n*2.72),re,n*.1,-n*.16,.02);c.renderOrder=1;let l=e=>{let t=new eh(e.map(e=>new K(...e)),72);return t.rotateX(Math.PI/2),t};r.put(s,l([[n+.02,0],[n,I-.5],[n-.06,I-.2],[n-.24,I-.04],[n-.5,I],[n-.82,I-.03],[n-.96,I-.16]]),ie),r.put(s,l([[n-.94,I-.12],[n-1.06,I-.32],[n-1.3,I-.34]]),ae);let u=r.mat(N,{map:r.keep(_3([`#2c4a9a`,`#5a3fa0`,`#246a72`][i%3],i*1.3)),roughness:.3,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.55});r.put(s,r6(n-1.02,.62),u,0,0,I-.5)});let[L,oe]=F(e.flash[0],e.flash[1]),R=e.flash[2],se=r.keep(new rd({color:`#fff6da`,transparent:!0,opacity:0,depthWrite:!1})),ce=r.keep(new rd({map:r.keep(y3(`255,248,226`,1,0)),transparent:!0,opacity:0,blending:2,depthWrite:!1}));if(r.put(P,new df(R+.28,40),ae,L,oe,j.alto+.02),r.put(P,new df(R,40),r.mat(N,{map:r.keep(v3()),roughness:.3,clearcoat:1,clearcoatRoughness:.05}),L,oe,j.alto+.05),r.put(P,new df(R,40),se,L,oe,j.alto+.09).renderOrder=4,r.put(P,new th(92,92),ce,L,oe,j.alto+3).renderOrder=5,e.lidar){let[t,n]=F(e.lidar[0],e.lidar[1]);r.put(P,new df(e.lidar[2],40),r.mat(N,{color:`#0c0b10`,roughness:.3,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:.4}),t,n,j.alto+.05)}{let[t,n]=F(e.micro[0],e.micro[1]);r.put(P,new df(e.micro[2],20),_,t,n,j.alto+.05)}let le=[],ue=(e,t,n,i,o)=>(t.rotateY(e*Math.PI/2),r.put(f.g,t,n,e*(a/2+o),i,0)),de=t=>([n,i,a])=>{if(a===`sim`){ue(t,f3(c3(3,i,1.45),0,!1,[c3(2.76,i-.24,1.33).reverse()]),_,n,.012);let e=new df(.42,16);ue(t,e,_,n-i/2-1.6,.012);return}let o=a===`control`,s=a===`silencio`?2.5:2.9,c=o?.06:a===`silencio`?.3:.5;ue(t,f3(c3(s+.36,i+.36,s/2+.18),0),_,n,.008);let l=o?r.mat(f,{color:e.canto.color,metalness:.8,roughness:.1,clearcoat:1}):g,u=p3(s,i,s/2,c,.16).map(e=>ue(t,e,l,n,0));u.forEach(e=>{e.name=a,e.userData.dir=t}),le.push(...u)};e.izquierda.forEach(de(-1)),e.derecha.forEach(de(1));let fe=r.mat(f,{color:new X(e.canto.color).multiplyScalar(d?.62:.8),metalness:.35,roughness:.55}),pe=(t,n)=>{let r=[],i=[],a=[],o=v.filter(t=>t[0]<(e.uni?3.4:1.01));return o.forEach(([e,s],c)=>{let[l,u]=t(e-.012),d=o[Math.min(o.length-1,c+1)],f=o[Math.max(0,c-1)],p=d[1]-f[1],m=d[0]-f[0],h=Math.hypot(p,m)||1,g=Math.sign(t(0)[0]-t(5)[0]),_=Math.sign(t(0)[1]-t(5)[1]);for(let e of[-1,1])r.push(l+n[0]*e,u+n[1]*e,s),i.push(g*p/h,_*p/h,m/h);if(c){let e=c*2;a.push(e-2,e-1,e+1,e-2,e+1,e)}}),{pos:r,nor:i,idx:a}},me=[];for(let t of e.uni?[o/2-16.5,-o/2+15.2]:[o/2-17.6,-o/2+17.6])for(let e of[-1,1])me.push([n=>[e*(a/2-n),t],[0,.52]]);e.uni||(me.push([e=>[a*.2,o/2-e],[.52,0]]),me.push([e=>[-a*.3,-o/2+e],[.52,0]])),me.forEach(([e,t])=>{let n=pe(e,t),i=new th(1,1);i.deleteAttribute(`uv`),o6(i,n),fe.side=2,r.put(f.g,i,fe)});let he=(e,t,n,i=0,a=.012)=>(e.rotateX(Math.PI/2),r.put(f.g,e,t,n,-o/2-a,i)),ge=e.puerto===`usb`?9:8.6,_e=e.puerto===`usb`?3.2:2.7;he(f3(c3(ge+.5,_e+.5,_e/2+.2),0),r.mat(f,{color:e.canto.color,metalness:1,roughness:.2}),0,0,.008),he(f3(c3(ge,_e,_e/2-.05),0),_,0),e.puerto===`usb`&&he(f3(c3(6.4,.7,.1),0),r.mat(f,{color:`#3a3b3f`,roughness:.5,metalness:.5}),0,0,.016);for(let t of[-1,1])he(new df(.95,24),r.mat(f,{color:e.canto.color,metalness:1,roughness:.3}),t*7.6,0),he(new df(.42,5),_,t*7.6,0,.018);for(let t=0;t<6;t++)he(new df(.72,20),_,11.4+t*2.45),t<(e.uni?6:3)&&he(new df(.72,20),_,-11.4-t*2.45);let ve={value:0},ye=e.uni?1.02:1.06,z=l3(a,o,c),be=e.luz[0]/e.pt[0],xe=c3(e.luz[0]-.24,e.luz[1]-.24,e.radio*be),Se=r.mat(p,{color:`#030304`,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.015,envMapIntensity:.55});r.put(p.g,u3(z,[[ye,l-1.7],[ye,l-.5],[ye+.05,l-.2],[ye+.22,l-.05],[ye+.55,l]]),Se),r.put(p.g,f3(z(ye+.55),l,!1,[[...xe].reverse()]),Se);let B=r.keep(new gh({color:`#020203`,roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.015,envMapIntensity:.55,transparent:!0,blending:0,fog:!1}));p.mats.push(B),B.onBeforeCompile=e=>{e.uniforms.ve=ve,e.fragmentShader=`uniform float ve;
`+e.fragmentShader.replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb * mix(1., .42, ve), 1. - ve);`)};let Ce=r.put(p.g,f3(xe,l),B);Ce.name=`pantalla`,r.put(p.g,f3(c3(11,.5,.25),0),r.mat(p,{color:`#26272b`,roughness:.7,metalness:.6}),0,o/2-ye-.72,l+.006);let V=r.mat(p,{color:`#1c1d21`,roughness:.5,metalness:.7});r.put(p.g,f3(z(ye+.7),l-1.7,!0),V);let H=r.mat(p,{color:`#33343a`,roughness:.32,metalness:1});r.put(p.g,f3(c3(a*.74,o*.7,5),l-1.74,!0),H,0,-o*.03);let we=C3(e,t,n,r,b),Te=[p,...we,f,...h?[m]:[]];return Te.forEach(e=>{e.g.name=e.id,i.add(e.g)}),{m:e,root:i,piezas:Te,ve,vidrio:[Se,B],led:se,halo:ce,botones:le,zPantalla:l,cerrado:e=>we.forEach(t=>{t.g.visible=!e}),dispose:()=>r.bin.forEach(e=>e.dispose())}}function o6(e,{pos:t,nor:n,idx:r}){e.setAttribute(`position`,new tu(new Float32Array(t),3)),e.setAttribute(`normal`,new tu(new Float32Array(n),3)),e.setIndex(r)}var s6=21*Math.PI/180,c6=Math.PI/180,l6=(e,t,n)=>Math.min(n,Math.max(t,e)),u6=class{constructor(e,t=90){$(this,`x`,void 0),$(this,`v`,0),$(this,`to`,void 0),$(this,`k`,void 0),this.x=this.to=e,this.k=t}step(e){for(let t=e;t>0;t-=.008){let e=Math.min(.008,t);this.v+=(this.k*(this.to-this.x)-2*Math.sqrt(this.k)*this.v)*e,this.x+=this.v*e}}set(e){this.x=this.to=e,this.v=0}get still(){return Math.abs(this.to-this.x)<.001*Math.max(1,Math.abs(this.to))&&Math.abs(this.v)<.002*Math.max(1,Math.abs(this.to))}},d6=new X(`#030304`),f6=new X(`#eff2f8`),p6={pantalla:[-24,26,0],camaras:[14,206,0],trasera:[8,204,0],chasis:[-38,24,0],iman:[-36,18,0],placa:[-34,22,0],bateria:[-36,24,0]},m6=class{constructor(e,t,n,r,i,a,o,s){$(this,`movil`,void 0),$(this,`modo`,`giro`),$(this,`elegida`,null),$(this,`r`,void 0),$(this,`s`,new xc),$(this,`cam`,new yg(21,1,10,9e3)),$(this,`env`,void 0),$(this,`W`,1),$(this,`H`,1),$(this,`D`,1),$(this,`marco`,{arriba:0,abajo:0,inicio:0,fin:0}),$(this,`giro`,new u6(0)),$(this,`cabeceo`,new u6(0)),$(this,`vuelta`,new u6(0)),$(this,`talla`,new u6(1)),$(this,`px`,new u6(0)),$(this,`py`,new u6(0)),$(this,`abre`,new u6(0,34)),$(this,`zoom`,new u6(1,120)),$(this,`brillo`,new u6(0,60)),$(this,`vez`,0),$(this,`alza`,new Map),$(this,`niebla`,new u6(0,55)),$(this,`suGiro`,new u6(0,70)),$(this,`suCabeceo`,new u6(0,70)),$(this,`fog`,new bc(f6,1,2)),$(this,`cajas`,new Map),$(this,`raf`,0),$(this,`last`,0),$(this,`slow`,[]),$(this,`dpr`,Math.min(window.devicePixelRatio||1,2)),$(this,`gone`,!1),$(this,`hands`,new Map),$(this,`from`,{x:0,y:0,t:0,far:!1,pinch:0,zoom:1}),$(this,`speed`,{x:0,y:0,t:0}),$(this,`sway`,0),$(this,`espera`,0),$(this,`canvas`,void 0),$(this,`luz`,void 0),$(this,`zona`,void 0),$(this,`calm`,void 0),$(this,`di`,void 0),$(this,`meta`,{talla:1}),$(this,`down`,e=>{if(e.button||e.target.closest?.(`button, a, [data-quieto]`)||this.modo===`uso`&&this.luz.contains(e.target))return;this.hands.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.zona.setPointerCapture?.(e.pointerId),this.sway=-1;let[t,n]=[...this.hands.values()];this.from={x:e.clientX,y:e.clientY,t:performance.now(),far:!!n,pinch:n?Math.hypot(t.x-n.x,t.y-n.y):0,zoom:this.zoom.x},this.speed={x:0,y:0,t:performance.now()},this.di.tocada()}),$(this,`move`,e=>{let t=this.hands.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(this.hands.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.hands.size>1){let[e,t]=[...this.hands.values()];this.from.pinch&&this.zoom.set(l6(this.from.zoom*Math.hypot(e.x-t.x,e.y-t.y)/this.from.pinch,1,3)),this.wake();return}if(!this.from.far&&Math.hypot(e.clientX-this.from.x,e.clientY-this.from.y)<6)return;this.from.far=!0;let i=.0088/Math.sqrt(this.zoom.x),a=performance.now(),o=Math.max(1,a-this.speed.t);this.speed={x:this.speed.x*.6+n/o*.4,y:this.speed.y*.6+r/o*.4,t:a},this.elegida?(this.suGiro.set(this.suGiro.x+n*i),this.suCabeceo.set(l6(this.suCabeceo.x+r*i,-60*c6,80*c6))):this.modo===`piezas`?(this.vuelta.set(this.vuelta.x+n*i),this.cabeceo.set(l6(this.cabeceo.x+r*i,-88*c6,-14*c6))):(this.giro.set(this.giro.x+n*i),this.cabeceo.set(l6(this.cabeceo.x+r*i,-70*c6,70*c6))),this.wake()}),$(this,`up`,e=>{if(!this.hands.delete(e.pointerId))return;if(this.hands.size){this.from.far=!0,this.from.pinch=0;return}if(!this.from.far&&e.type===`pointerup`){performance.now()-this.from.t<600&&this.toca(e.clientX,e.clientY);return}if(this.modo===`uso`){this.mira(`uso`);return}if(this.calm||performance.now()-this.speed.t>80)return;let t=l6(this.speed.x,-3,3)*1.5,n=this.elegida?this.suGiro:this.modo===`piezas`?this.vuelta:this.giro;n.to=n.x+t,n.v=t*4,this.wake()}),$(this,`wheel`,e=>{this.modo===`uso`&&this.luz.contains(e.target)||(e.preventDefault(),this.sway=-1,this.zoom.to=l6(this.zoom.to*Math.exp(-e.deltaY*.0016),1,3),this.wake())}),$(this,`lost`,e=>{e.preventDefault(),cancelAnimationFrame(this.raf),this.raf=0,this.aguarda()}),$(this,`back`,()=>{clearTimeout(this.espera),this.env.dispose(),this.env=o3(this.r),this.s.environment=this.env,this.wake()}),$(this,`wake`,()=>{!this.raf&&!this.gone&&this.W>1&&(this.last=0,this.raf=requestAnimationFrame(this.frame))}),$(this,`frame`,e=>{this.raf=0;let t=this.last?Math.min(.12,(e-this.last)/1e3):.016;this.last=e,this.sway>=0&&this.elegida&&!this.calm?(this.sway+=t,this.sway>13?this.sway=-1:this.suGiro.to=20*c6*Math.sin(this.sway*.7)):this.sway>=0&&this.modo===`giro`&&!this.calm&&(this.sway+=t,this.sway>14?this.sway=-1:this.sway>1.6&&(this.giro.to=(-30+13*Math.sin((this.sway-1.6)*.72))*c6));let n=this.todos;this.calm?n.forEach(e=>e.set(e.to)):n.forEach(e=>e.step(t)),this.abre.to===0&&this.abre.x<.004&&(this.abre.set(0),this.movil.cerrado(!0)),this.pon(),this.r.render(this.s,this.cam),this.di.cuadro(this),(this.sway>=0&&(this.modo===`giro`||this.elegida)&&!this.calm||n.some(e=>!e.still))&&!this.gone?(this.pace(t),this.luz.style.willChange=`transform`,this.raf||(this.raf=requestAnimationFrame(this.frame))):this.luz.style.willChange=``}),this.canvas=e,this.luz=t,this.zona=n,this.calm=o,this.di=s,this.r=new a3({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`}),this.r.debug.checkShaderErrors=!1,this.r.toneMapping=7,this.r.toneMappingExposure=1.02,this.r.setClearColor(0,0),this.env=o3(this.r),this.s.environment=this.env,this.movil=a6(r,i,a),this.s.add(this.movil.root),this.movil.root.updateMatrixWorld(!0);for(let e of this.movil.piezas)this.cajas.set(e,new ll().setFromObject(e.g));this.movil.cerrado(!0);for(let e of this.movil.piezas)this.alza.set(e,new u6(0,60));this.s.fog=this.fog,this.giro.set((o?-30:-206)*c6),this.giro.to=-30*c6,this.cabeceo.set(9*c6),n.addEventListener(`pointerdown`,this.down),n.addEventListener(`pointermove`,this.move),n.addEventListener(`pointerup`,this.up),n.addEventListener(`pointercancel`,this.up),n.addEventListener(`wheel`,this.wheel,{passive:!1}),e.addEventListener(`webglcontextlost`,this.lost),e.addEventListener(`webglcontextrestored`,this.back)}mide(e,t,n){let r=this.W===1;this.W=e,this.H=t,this.marco=n,this.D=t/2/Math.tan(s6/2),this.r.setPixelRatio(this.dpr),this.r.setSize(e,t,!1),this.cam.fov=21,this.cam.aspect=e/t,this.cam.position.z=this.D,this.cam.near=this.D*.2,this.cam.far=this.D*3,this.cam.updateProjectionMatrix(),this.encaja(),r&&(this.talla.set(this.talla.to*(this.calm?1:.82)),this.talla.to=this.meta.talla,this.px.set(this.px.to),this.py.set(this.py.to)),this.wake()}turn(e,t,n){return new ho().setFromEuler(new ys(t,e,n,`XYZ`))}encaja(){let{m:e,piezas:t}=this.movil,{arriba:n,abajo:r,inicio:i,fin:a}=this.marco,o=this.W-i-a,s=this.H-n-r,c=(i-a)/2,l=(r-n)/2;if(this.modo!==`piezas`){let t=this.modo===`uso`?Math.min(s/(e.h+1),o/(e.w+1.4)):Math.min(s*.88/e.h,o*.8/Math.hypot(e.w,e.d));this.meta.talla=this.talla.to=t,this.px.to=c,this.py.to=l;return}let u=this.turn(0,this.cabeceo.to,this.vuelta.to),d=new q,f=this.D,p=s/e.h*.7,m=c,h=l;for(let e=0;e<5;e++){let e=1e9,n=-1e9,r=1e9,i=-1e9;for(let a of t)for(let t=0;t<8;t++){let o=this.cajas.get(a);d.set(t&1?o.max.x:o.min.x,t&2?o.max.y:o.min.y,t&4?o.max.z:o.min.z).add(a.a).applyQuaternion(u);let s=f/(f-d.z*p),c=(m+d.x*p)*s,l=(h+d.y*p)*s;e=Math.min(e,c),n=Math.max(n,c),r=Math.min(r,l),i=Math.max(i,l)}p*=Math.min(o*.94/(n-e),s*.95/(i-r)),m+=c-(e+n)/2,h+=l-(r+i)/2}this.meta.talla=this.talla.to=p,this.px.to=m,this.py.to=h}mira(e){let t=this.modo;this.modo=e,this.vez++,e!==`piezas`&&(this.elegida=null);let n=(e,t)=>t+Math.round((e-t)/(2*Math.PI))*2*Math.PI;e===`uso`&&(this.giro.to=n(this.giro.x,0),this.cabeceo.to=0,this.vuelta.to=n(this.vuelta.x,0),this.zoom.to=1),e===`giro`&&(this.giro.to=n(this.giro.x,-30*c6),this.cabeceo.to=9*c6,this.vuelta.to=n(this.vuelta.x,0),t!==`giro`&&(this.zoom.to=1)),e===`piezas`&&(this.giro.to=n(this.giro.x,0),this.cabeceo.to=-61*c6,this.vuelta.to=n(this.vuelta.x,(this.W>this.H?30:20)*c6),this.zoom.to=1,this.movil.cerrado(!1)),this.abre.to=+(e===`piezas`),this.pinta(),this.encaja(),this.wake()}elige(e){this.elegida=e,this.pinta(),this.encaja(),this.wake()}pinta(){this.niebla.to=+!!this.elegida;for(let[e,t]of this.alza)t.to=+(this.elegida===e.id);this.elegida&&(this.suGiro.to=this.suCabeceo.to=0,this.sway=0)}gira(e,t=0){this.sway=-1,this.elegida?(this.suGiro.to+=e,this.suCabeceo.to=l6(this.suCabeceo.to+t,-60*c6,80*c6)):this.modo===`piezas`?(this.vuelta.to+=e,this.cabeceo.to=l6(this.cabeceo.to+t,-88*c6,-14*c6)):(this.giro.to+=e,this.cabeceo.to=l6(this.cabeceo.to+t,-70*c6,70*c6)),this.wake()}voltea(){this.sway=-1;let e=Math.cos(this.giro.to)<0;this.giro.to=Math.round(this.giro.to/(2*Math.PI))*2*Math.PI+(e?-30:156)*c6,this.cabeceo.to=6*c6,this.wake()}get deEspaldas(){return Math.cos(this.giro.to)<0}acerca(e){this.zoom.to=l6(this.zoom.to*e,1,3),this.wake()}get cerca(){return this.zoom.to}enciende(e){this.brillo.to=e,this.wake()}asoma(){let e=++this.vez;this.giro.to=Math.round(this.giro.x/(2*Math.PI))*2*Math.PI+203*c6,this.cabeceo.to=5*c6;let t=this.modo;this.modo=`giro`,this.encaja(),this.modo=t,this.wake(),setTimeout(()=>{e===this.vez&&this.modo===`uso`&&this.mira(`uso`)},2700)}pulsa(e){let t=this.movil.botones.filter(t=>t.name===e);t.forEach(e=>{e.position.x=e.userData.dir*(this.movil.m.w/2-.3)}),this.wake(),setTimeout(()=>{t.forEach(e=>{e.position.x=e.userData.dir*this.movil.m.w/2}),this.wake()},150)}get sombra(){let e=this.talla.x*this.zoom.x,{w:t,h:n,d:r}=this.movil.m,i=this.giro.x;return{x:this.W/2+this.px.x,y:this.H/2-this.py.x+n/2*e*Math.cos(this.cabeceo.x),w:e*(Math.abs(Math.cos(i))*t+Math.abs(Math.sin(i))*r),o:1-Math.min(1,this.abre.x*1.4)}}get abierto(){return this.abre.x}linterna(e){this.movil.led.opacity=+!!e,this.movil.halo.opacity=e?.95:0,this.wake()}punto(e){let t=e.ancla.clone().applyMatrix4(e.g.matrixWorld),n=this.D/(this.D-t.z);return{x:this.W/2+t.x*n,y:this.H/2-t.y*n}}toca(e,t){let n=this.canvas.getBoundingClientRect(),r=new f_;r.setFromCamera(new K((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2),this.cam);let i=r.intersectObject(this.movil.root,!0).find(e=>e.object.material?.opacity!==0&&e.object.renderOrder<4);if(!i)this.modo===`piezas`&&this.di.pieza(null);else{if(i.object.userData.dir&&this.modo!==`piezas`)return this.pulsa(i.object.name),this.di.boton(i.object.name);if(this.modo===`piezas`){let e=i.object;for(;e&&e.parent!==this.movil.root;)e=e.parent;return this.di.pieza(e?.name??null)}i.object.name===`pantalla`&&this.di.pantalla()}}get todos(){return[this.giro,this.cabeceo,this.vuelta,this.talla,this.px,this.py,this.abre,this.zoom,this.brillo,this.niebla,this.suGiro,this.suCabeceo,...this.alza.values()]}aguarda(){clearTimeout(this.espera),this.espera=window.setTimeout(()=>document.hidden?this.aguarda():this.di.perdida(),4e3)}pace(e){if(this.slow.push(e),this.slow.length<24)return;let t=[...this.slow].sort((e,t)=>e-t)[12];this.slow=[],t>.034&&this.dpr>1&&(this.dpr=Math.max(1,this.dpr*.72),this.r.setPixelRatio(this.dpr),this.r.setSize(this.W,this.H,!1))}pon(){let{root:e,piezas:t,m:n,zPantalla:r}=this.movil,i=this.abre.x,a=this.talla.x*this.zoom.x;this.movil.ve.value=this.brillo.x,e.position.set(this.px.x,this.py.x,0),e.quaternion.copy(this.turn(this.giro.x,this.cabeceo.x,this.vuelta.x)),e.scale.setScalar(a);let o=this.niebla.x;this.fog.near=this.D-270,this.fog.far=this.fog.near+350/Math.max(1e-4,o);let s=o*(1-this.alza.get(t[0]).x);this.luz.style.setProperty(`--niebla`,(s*.8).toFixed(3)),this.movil.vidrio.forEach(e=>e.color.copy(d6).lerp(f6,s*.7*(e.fog?1:1-this.brillo.x)));for(let e of t){e.g.position.copy(e.a).multiplyScalar(i),e.g.quaternion.identity(),e.g.scale.setScalar(1);let t=this.alza.get(e).x;t>5e-4&&this.saca(e,t*i,a)}e.updateMatrixWorld(!0);let c=n.luz[0]/n.pt[0],l=t[0].g.matrixWorld,u=l.clone().multiply(new ls().makeTranslation(0,0,r)).multiply(new ls().makeScale(c,c,c)).elements,d=new q(0,0,1).transformDirection(l).dot(new q(0,0,this.D).sub(new q().setFromMatrixPosition(l)).normalize());this.luz.style.visibility=d>.01?``:`hidden`,this.luz.style.transform=`matrix3d(${u.map((e,t)=>t%4==1==(t>=4&&t<8)?e:-e).map(e=>+e.toFixed(6)).join()})`}saca(e,t,n){let r=this.cajas.get(e),i=r.getSize(new q),a=r.getCenter(new q),{arriba:o,abajo:s,inicio:c,fin:l}=this.marco,u=this.W-c-l,d=this.H-o-s,f=(this.D-460)/this.D,[p,m,h]=p6[e.id]??[-40,20,0],g=Math.min(u*.7/(i.x+i.z*.4),d*(u>d?.58:.7)/(i.y*Math.max(.6,Math.cos(p*c6))+i.z*.5),n*3)*f*this.zoom.x,_=this.movil.root.quaternion.clone().invert(),v=new ho().setFromEuler(new ys(p*c6+this.suCabeceo.x,m*c6+this.suGiro.x,h*c6,`XYZ`)),y=_.clone().multiply(v),b=g/n,x=new q((c-l)/2*f,(s-o)/2*f,460).sub(this.movil.root.position).divideScalar(n).applyQuaternion(_).sub(a.multiplyScalar(b).applyQuaternion(y));e.g.position.lerp(x,t),e.g.quaternion.slerp(y,t),e.g.scale.setScalar(1+(b-1)*t)}get hondo(){return this.D}retrato(e,t,n,r,i){cancelAnimationFrame(this.raf),this.raf=0,this.sway=-1,this.todos.forEach(e=>e.set(e.to)),e!==void 0&&this.giro.set(e*c6),t!==void 0&&this.cabeceo.set(t*c6),n!==void 0&&this.vuelta.set(n*c6),r!==void 0&&this.abre.set(r),i!==void 0&&this.zoom.set(i),this.pon(),this.r.render(this.s,this.cam),this.di.cuadro(this)}cierra(){this.gone=!0,cancelAnimationFrame(this.raf),clearTimeout(this.espera);let e=this.zona;e.removeEventListener(`pointerdown`,this.down),e.removeEventListener(`pointermove`,this.move),e.removeEventListener(`pointerup`,this.up),e.removeEventListener(`pointercancel`,this.up),e.removeEventListener(`wheel`,this.wheel),this.canvas.removeEventListener(`webglcontextlost`,this.lost),this.canvas.removeEventListener(`webglcontextrestored`,this.back),this.movil.dispose(),this.env.dispose(),this.r.dispose(),this.r.forceContextLoss()}},h6={fase:`apagado`,app:null,pag:``,desde:null,oscuro:!1,brillo:.92,volumen:.6,silencio:!1,avion:!1,wifi:!0,bt:!0,linterna:!1,carga:!1,centro:!1,apagando:!1,fotos:[],crono:{desde:null,antes:0,vueltas:[]},aviso:null,vol:0},g6=(0,e.createContext)(null),_6=()=>(0,e.useContext)(g6);function v6(t=1e3){let[n,r]=(0,e.useState)(()=>new Date);return(0,e.useEffect)(()=>{let e=0,n=()=>{r(new Date),e=window.setTimeout(n,t-Date.now()%t+4)};return e=window.setTimeout(n,t-Date.now()%t+4),()=>clearTimeout(e)},[t]),n}var y6=(e,t)=>new Intl.DateTimeFormat(t,{hour:`numeric`,minute:`2-digit`,hourCycle:`h23`}).format(e),b6=(e,t=Date.now())=>e.antes+(e.desde?t-e.desde:0),x6=(e,t=!0)=>{let n=Math.floor(e/1e3),r=Math.floor(n/60),i=e=>String(e).padStart(2,`0`);return`${t?i(r):r}:${i(n%60)}${t?`,`+i(Math.floor(e/10)%100):``}`};function S6(e){let t=0,n=0,r=e;for(;r&&!r.classList.contains(`ip`);)t+=r.offsetLeft-r.offsetParent.scrollLeft,n+=r.offsetTop-r.offsetParent.scrollTop,r=r.offsetParent;return{x:t,y:n,w:e.offsetWidth,h:e.offsetHeight}}var C6=e=>{let t=e.closest(`.ip`);return t&&t.getBoundingClientRect().height/t.offsetHeight||1};function w6({titulo:n,atras:r,children:i,className:a=``}){let{t:o}=_6(),[s,c]=(0,e.useState)(!1),l=(0,e.useRef)(null);return(0,e.useEffect)(()=>{l.current?.scrollTo(0,0)},[n]),(0,t.jsxs)(`div`,{className:`ip-pag ${a}`,children:[(0,t.jsxs)(`header`,{className:`ip-cab`,"data-baja":s||void 0,children:[r&&(0,t.jsx)(`button`,{type:`button`,className:`ip-atras`,onClick:r,"aria-label":o(`atras`),children:(0,t.jsx)(ee,{"aria-hidden":!0})}),(0,t.jsx)(`b`,{"aria-hidden":!0,children:n})]}),(0,t.jsxs)(`div`,{ref:l,className:`ip-rueda`,tabIndex:-1,onScroll:e=>c(e.currentTarget.scrollTop>44),children:[(0,t.jsx)(`h2`,{children:n}),i]})]})}var T6=({t:e,nota:n,children:r})=>(0,t.jsxs)(`section`,{className:`ip-grupo`,children:[e&&(0,t.jsx)(`h3`,{children:e}),(0,t.jsx)(`div`,{className:`ip-filas`,children:r}),n&&(0,t.jsx)(`p`,{className:`ip-nota`,children:n})]}),E6=({color:e,children:n})=>(0,t.jsx)(`span`,{className:`ip-punto`,style:{background:e},"aria-hidden":!0,children:n});function eb({icono:e,color:n=`#8e8e93`,nombre:r,valor:i,abre:a,on:o,cambia:s}){let c=(0,t.jsxs)(t.Fragment,{children:[e&&(0,t.jsx)(E6,{color:n,children:e}),(0,t.jsx)(`span`,{className:`ip-nombre`,children:r}),i!==void 0&&(0,t.jsx)(`span`,{className:`ip-valor`,children:i}),a&&(0,t.jsx)(ne,{className:`ip-flecha`,"aria-hidden":!0})]});return s?(0,t.jsxs)(`button`,{type:`button`,role:`switch`,"aria-checked":!!o,className:`ip-fila`,onClick:s,children:[c,(0,t.jsx)(`i`,{className:`ip-llave`,"data-on":o||void 0,"aria-hidden":!0})]}):a?(0,t.jsx)(`button`,{type:`button`,className:`ip-fila`,onClick:a,children:c}):(0,t.jsx)(`div`,{className:`ip-fila`,children:c})}function tb({v:n,pon:r,nombre:i,alta:a,icono:o}){let s=(0,e.useRef)(null),c=e=>r(Math.round(Math.max(0,Math.min(1,e))*100)/100),l=(e,t)=>{let n=s.current,r=e.currentTarget.getBoundingClientRect();if(!n)return;if(a){let i=n.y-e.clientY;Math.abs(i)>3&&(n.far=!0),n.far?c(n.v+i/r.height):t&&c(1-(e.clientY-r.top)/r.height);return}let i=14*r.width/e.currentTarget.offsetWidth,o=(e.clientX-r.left-i)/(r.width-2*i);c(getComputedStyle(e.currentTarget).direction===`rtl`?1-o:o)};return(0,t.jsxs)(`label`,{className:a?`ip-barra ip-alta`:`ip-barra`,style:{"--v":n},onPointerDown:e=>{if(!e.button){e.stopPropagation(),s.current={y:e.clientY,v:n,far:!1};try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}a||l(e,!1)}},onPointerMove:e=>l(e,!1),onPointerUp:e=>{l(e,!0),s.current=null},onPointerCancel:()=>{s.current=null},children:[(0,t.jsx)(`input`,{type:`range`,min:0,max:1,step:.01,value:n,"aria-label":i,onChange:e=>r(+e.currentTarget.value)}),o]})}var nb=({children:e,onClick:n,href:r,fuera:i,suave:a,className:o=``})=>r?(0,t.jsx)(`a`,{className:`ip-boton ${o}`,"data-suave":a||void 0,href:r,...i?{target:`_blank`,rel:`noopener`}:{},onClick:n,children:e}):(0,t.jsx)(`button`,{type:`button`,className:`ip-boton ${o}`,"data-suave":a||void 0,onClick:n,children:e});function rb(t,n,r){let[i,a]=(0,e.useState)(0);return(0,e.useEffect)(()=>{if(!t){a(0);return}if(r){a(1);return}let e=0,i=performance.now(),o=t=>{let r=Math.min(1,(t-i)/n);a(r),r<1&&(e=requestAnimationFrame(o))};return e=requestAnimationFrame(o),()=>cancelAnimationFrame(e)},[t,n,r]),i}var ib=({id:e,a:n,b:r})=>(0,t.jsxs)(`linearGradient`,{id:e,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,t.jsx)(`stop`,{stopColor:n}),(0,t.jsx)(`stop`,{offset:`1`,stopColor:r})]}),ab=({id:e,a:n,b:r,children:i})=>(0,t.jsxs)(`svg`,{viewBox:`0 0 60 60`,"aria-hidden":!0,children:[(0,t.jsx)(`defs`,{children:(0,t.jsx)(ib,{id:`ic-`+e,a:n,b:r})}),(0,t.jsx)(`rect`,{width:`60`,height:`60`,fill:`url(#ic-${e})`}),i]}),ob=(e,t,n,r,i)=>{let a=``;for(let o=0;o<i;o++)for(let[s,c]of[[-.27,r],[-.17,n],[.17,n],[.27,r]]){let n=(o+s)/i*Math.PI*2;a+=`${a?`L`:`M`}${(e+c*Math.sin(n)).toFixed(2)} ${(t-c*Math.cos(n)).toFixed(2)}`}return a+`Z`},sb=()=>{let e=v6(),n=(e.getHours()%12+e.getMinutes()/60)*30,r=(e.getMinutes()+e.getSeconds()/60)*6,i=e.getSeconds()*6;return(0,t.jsxs)(`g`,{strokeLinecap:`round`,children:[(0,t.jsxs)(`g`,{stroke:`#111`,strokeWidth:`2.6`,children:[(0,t.jsx)(`path`,{d:`M30 30V19.5`,transform:`rotate(${n} 30 30)`}),(0,t.jsx)(`path`,{d:`M30 30V13.5`,strokeWidth:`2`,transform:`rotate(${r} 30 30)`})]}),(0,t.jsx)(`path`,{d:`M30 34V12.5`,stroke:`#1748d8`,strokeWidth:`1`,transform:`rotate(${i} 30 30)`}),(0,t.jsx)(`circle`,{cx:`30`,cy:`30`,r:`1.9`,fill:`#1748d8`})]})},cb=`M20.4 14.6c1.5-.9 3.3-.5 4.3.9l2.9 4.2c1 1.4.7 3.2-.5 4.3l-2 1.8c-.6.5-.7 1.3-.4 2 1.5 2.9 3.8 5.2 6.7 6.7.7.3 1.5.2 2-.4l1.8-2c1.1-1.2 2.9-1.5 4.3-.5l4.2 2.9c1.4 1 1.8 2.8.9 4.3-1.700 2.900-4.900 6.400-8.700 6.100C25.600 44.100 15.900 34.400 15.100 24.100c-.3-4 2.500-7.700 5.300-9.500z`;function lb({a:e}){let{m:n,d:r}=_6();switch(e){case`funciones`:return(0,t.jsxs)(ab,{id:`f`,a:`#7b6bff`,b:`#3f2fd6`,children:[(0,t.jsx)(`path`,{d:`M30 11.500c1.700 10.300 6.500 15.100 16.800 16.800v3.400C36.500 33.400 31.700 38.200 30 48.500 28.300 38.200 23.500 33.400 13.200 31.700v-3.400C23.500 26.600 28.300 21.800 30 11.500z`,fill:`#fff`}),(0,t.jsx)(`path`,{d:`M45 11c.6 3.400 2 4.900 5.400 5.500-3.400.6-4.800 2-5.400 5.500-.6-3.500-2-4.900-5.400-5.500C43 15.900 44.400 14.400 45 11z`,fill:`#d9d3ff`})]});case`piezas`:return(0,t.jsx)(ab,{id:`p`,a:`#39404f`,b:`#12151d`,children:(0,t.jsxs)(`g`,{strokeLinejoin:`round`,children:[(0,t.jsx)(`path`,{d:`M30 33l17 8.200-17 8.200-17-8.200z`,fill:`#8a93a6`}),(0,t.jsx)(`path`,{d:`M30 25.500l17 8.200-17 8.200-17-8.200z`,fill:`#e08b3e`}),(0,t.jsx)(`path`,{d:`M30 18l17 8.200-17 8.200-17-8.200z`,fill:`#2fbf6a`}),(0,t.jsx)(`path`,{d:`M30 10.500l17 8.200-17 8.200-17-8.200z`,fill:`#7db4ff`})]})});case`bateria`:return(0,t.jsxs)(ab,{id:`b`,a:`#5ee37a`,b:`#1fa94b`,children:[(0,t.jsx)(`rect`,{x:`12`,y:`20`,width:`32`,height:`20`,rx:`6`,fill:`none`,stroke:`#fff`,strokeWidth:`2.800`}),(0,t.jsx)(`rect`,{x:`15.600`,y:`23.600`,width:`24.800`,height:`12.800`,rx:`3`,fill:`#fff`}),(0,t.jsx)(`path`,{d:`M46.600 26.500v7c1.600-.5 2.600-1.900 2.600-3.500s-1-3-2.600-3.500z`,fill:`#fff`}),(0,t.jsx)(`path`,{d:`M30.800 24.500l-7 6.700h4.300l-1.100 4.700 7.200-6.900h-4.400z`,fill:`#1fa94b`})]});case`fotos`:return(0,t.jsxs)(ab,{id:`fo`,a:`#ffffff`,b:`#eef3ff`,children:[(0,t.jsx)(`circle`,{cx:`40`,cy:`20`,r:`6.600`,fill:`#ffb300`}),(0,t.jsx)(`path`,{d:`M8 46l13.500-20c1-1.400 3-1.400 4 0L39 46z`,fill:`#1748d8`}),(0,t.jsx)(`path`,{d:`M25 46l10-14.200c1-1.400 3-1.400 4 0L50 46z`,fill:`#2fbf6a`}),(0,t.jsx)(`path`,{d:`M21.500 26c1-1.400 3-1.400 4 0l3.600 5.300-3.800 2.300-2.600-2-3.400 2.300-2-1.900z`,fill:`#cfe0ff`})]});case`reloj`:return(0,t.jsxs)(ab,{id:`r`,a:`#23252b`,b:`#0b0c0f`,children:[(0,t.jsx)(`circle`,{cx:`30`,cy:`30`,r:`21.500`,fill:`#fff`}),Array.from({length:12},(e,n)=>(0,t.jsx)(`path`,{d:`M30 11v3.200`,stroke:`#111`,strokeWidth:n%3?1.1:2,transform:`rotate(${n*30} 30 30)`},n)),(0,t.jsx)(sb,{})]});case`calculadora`:return(0,t.jsxs)(ab,{id:`c`,a:`#2c2e35`,b:`#101116`,children:[(0,t.jsx)(`rect`,{x:`12`,y:`10.500`,width:`36`,height:`9.500`,rx:`3`,fill:`#545865`}),[0,1,2].flatMap(e=>[0,1,2].map(n=>(0,t.jsx)(`circle`,{cx:17+n*13,cy:28.5+e*9.5,r:`3.900`,fill:n===2?`#ff9f0a`:`#d8dae0`},`${n}${e}`)))]});case`tienda`:return(0,t.jsxs)(ab,{id:`t`,a:`#ffffff`,b:`#e9efff`,children:[(0,t.jsx)(`image`,{href:`img/almantec-castillo.webp?v=e12f63f2`,x:`7.500`,y:`14`,width:`45`,height:`22.800`}),(0,t.jsx)(`path`,{d:`M14 43.500h32`,stroke:`#1748d8`,strokeWidth:`3.200`,strokeLinecap:`round`})]});case`telefono`:return(0,t.jsx)(ab,{id:`te`,a:`#6ae67d`,b:`#1fae45`,children:(0,t.jsx)(`path`,{d:cb,fill:`#fff`})});case`mensajes`:return(0,t.jsxs)(ab,{id:`m`,a:`#6ae67d`,b:`#1fae45`,children:[(0,t.jsx)(`path`,{d:`M30 13.500c10.300 0 18 6.500 18 15s-7.700 15-18 15c-1.900 0-3.700-.2-5.400-.6-2 1.700-4.900 2.900-8.200 2.900 1.600-1.500 2.600-3.500 2.800-5.500C14.800 37.500 12 33.300 12 28.500c0-8.500 7.700-15 18-15z`,fill:`#fff`}),(0,t.jsxs)(`g`,{fill:`#1fae45`,children:[(0,t.jsx)(`circle`,{cx:`22.500`,cy:`28.500`,r:`2.100`}),(0,t.jsx)(`circle`,{cx:`30`,cy:`28.500`,r:`2.100`}),(0,t.jsx)(`circle`,{cx:`37.500`,cy:`28.500`,r:`2.100`})]})]});case`camara`:return(0,t.jsxs)(ab,{id:`ca`,a:`#f3f4f7`,b:`#c3c7d0`,children:[(0,t.jsx)(`rect`,{x:`11`,y:`11`,width:`38`,height:`38`,rx:`12`,fill:`#dfe2e8`,stroke:`#aab0bc`,strokeWidth:`.8`}),n.lentes.map((e,n)=>{let i=r.lentes.length>2?[[21.5,21.5],[21.5,38.5],[37.8,30]][n]:[[22,22],[38,38]][n];return(0,t.jsxs)(`g`,{children:[(0,t.jsx)(`circle`,{cx:i[0],cy:i[1],r:`7.400`,fill:`#16181f`}),(0,t.jsx)(`circle`,{cx:i[0],cy:i[1],r:`4.300`,fill:`#29345c`}),(0,t.jsx)(`circle`,{cx:i[0]-1.5,cy:i[1]-1.6,r:`1.300`,fill:`#a9c4ff`})]},n)}),(0,t.jsx)(`circle`,{cx:`38`,cy:`17.500`,r:`2.500`,fill:`#fff`})]});case`ajustes`:return(0,t.jsxs)(ab,{id:`a`,a:`#aeb3be`,b:`#6d7280`,children:[(0,t.jsx)(`path`,{d:ob(30,30,20.5,16.5,14),fill:`#f4f5f8`}),(0,t.jsx)(`circle`,{cx:`30`,cy:`30`,r:`12.600`,fill:`#6d7280`}),(0,t.jsx)(`path`,{d:ob(30,30,10.6,8,9),fill:`#f4f5f8`}),(0,t.jsx)(`circle`,{cx:`30`,cy:`30`,r:`3.900`,fill:`#6d7280`})]})}}var ub=[[13,`img/vista-13.webp?v=da03a5c4`],[24,`img/vista-24.webp?v=14ddba02`],[48,`img/vista-48.webp?v=e9513660`],[77,`img/vista-77.webp?v=b6b5f4fe`],[100,`img/vista-100.webp?v=b6b9623c`],[200,`img/vista-200.webp?v=ea2f9e36`]];function db({mm:e,suave:n=!1,className:r=``}){let{d:i}=_6(),a=ub.filter(([e])=>i.lentes.some(t=>Math.abs(t.mm-e)<5));return(0,t.jsx)(`span`,{className:`ip-vista ${r}`,"data-suave":n||void 0,"aria-hidden":!0,children:a.filter(([t],n)=>n===0||t<=e*2.2).map(([n,r])=>(0,t.jsx)(`img`,{src:r,alt:``,draggable:!1,style:{transform:`scale(${(e/n).toFixed(4)})`,opacity:+(n<=e*1.001)}},n))})}var fb=`644 11 92 50`;function pb(){let e=_6(),{e:n,set:r,t:i,u:a,d:o,num:s}=e,c=e=>()=>r({pag:e}),l=c(``),u=a.battery===null?i(`consultar`):`${a.battery} %`;return n.pag===`info`?(0,t.jsx)(mb,{atras:l}):n.pag===`bateria`?(0,t.jsx)(gb,{atras:l}):n.pag===`pantalla`?(0,t.jsx)(_b,{atras:l}):n.pag===`faceid`?(0,t.jsx)(vb,{atras:l}):n.pag===`camara`?(0,t.jsxs)(w6,{titulo:i(`camara`),atras:l,children:[(0,t.jsx)(T6,{t:i(`rCamaras`),nota:i(`camaraB`),children:o.lentes.map(e=>(0,t.jsx)(eb,{nombre:`${s(e.x)}x · ${i(e.tipo)}`,valor:(0,t.jsxs)(`bdi`,{children:[e.mp,` MP · `,e.mm,` mm · f/`,s(+e.f)]})},e.x))}),(0,t.jsx)(T6,{t:i(`rFrontal`),children:(0,t.jsx)(eb,{nombre:i(`selfi`),valor:(0,t.jsxs)(`bdi`,{children:[o.frontal[0],` MP · f/`,s(+o.frontal[1])]})})}),(0,t.jsx)(nb,{onClick:()=>e.abre(`camara`),children:i(`abrirCamara`)})]}):(0,t.jsxs)(w6,{titulo:i(`ajustes`),children:[(0,t.jsx)(`div`,{className:`ip-filas ip-ficha`,children:(0,t.jsxs)(`button`,{type:`button`,className:`ip-fila`,onClick:c(`info`),children:[(0,t.jsx)(`img`,{src:a.img,alt:``,style:{background:e.fondo}}),(0,t.jsxs)(`span`,{className:`ip-nombre`,children:[(0,t.jsx)(`b`,{children:(0,t.jsx)(`bdi`,{children:a.name})}),(0,t.jsxs)(`small`,{children:[i(`segunda`),` · `,i(a.newBattery?`original`:`soloOriginal`)]})]})]})}),(0,t.jsxs)(T6,{children:[(0,t.jsx)(eb,{icono:(0,t.jsx)(V,{}),color:`#ff9500`,nombre:i(`avion`),on:n.avion,cambia:()=>r({avion:!n.avion})}),(0,t.jsx)(eb,{icono:(0,t.jsx)(Ct,{}),color:`#007aff`,nombre:`Wi-Fi`,on:n.wifi&&!n.avion,cambia:()=>r({wifi:!(n.wifi&&!n.avion),avion:!1})}),(0,t.jsx)(eb,{icono:(0,t.jsx)(k,{}),color:`#007aff`,nombre:`Bluetooth`,on:n.bt,cambia:()=>r({bt:!n.bt})})]}),(0,t.jsxs)(T6,{children:[(0,t.jsx)(eb,{icono:(0,t.jsx)(C,{}),color:`#34c759`,nombre:i(`bateria`),valor:u,abre:c(`bateria`)}),(0,t.jsx)(eb,{icono:(0,t.jsx)(pt,{}),color:`#007aff`,nombre:i(`pantallaBrillo`),abre:c(`pantalla`)}),(0,t.jsx)(eb,{icono:(0,t.jsx)(j,{}),color:`#8e8e93`,nombre:i(`camara`),abre:c(`camara`)}),(0,t.jsx)(eb,{icono:(0,t.jsx)(tt,{}),color:`#34c759`,nombre:i(`faceid`),abre:c(`faceid`)})]}),(0,t.jsxs)(T6,{children:[(0,t.jsx)(eb,{icono:(0,t.jsx)(ue,{}),color:`#8e8e93`,nombre:i(`info`),abre:c(`info`)}),(0,t.jsx)(eb,{icono:(0,t.jsx)(fe,{}),color:`#e08b3e`,nombre:i(`piezas`),abre:()=>e.piezas()})]})]})}function mb({atras:e}){let{t:n,u:r,d:i,num:a,color:o,gb:s}=_6(),[c,l,u]=i.medidas,d=e=>e.map(e=>e.replace(` `,`\xA0`)).join(`, `),f=[[[n(`rModelo`),r.name],[n(`rColor`),o],[n(`rCapacidad`),s??n(`consultar`)],[n(`salud`),r.battery===null?n(`consultar`):`${r.battery} %`]],[[n(`rPantalla`),`OLED, ${n(`pulgadas`,{a:a(i.pulgadas,1)})}`],[n(`rResolucion`),`${i.px[0]} × ${i.px[1]}`],[n(`rFrecuencia`),i.hz>60?n(`hasta`,{a:`120 Hz`}):`60 Hz`],[n(`rBrillo`),n(`nitsV`,{a:a(i.sol??i.hdr)})]],[[n(`rChip`),i.chip],[n(`rCamaras`),hb(i)],[n(`rFrontal`),`${i.frontal[0]} MP`],...i.optico>1?[[n(`rZoom`),`${i.optico}x`]]:[]],[[n(`rPeso`),`${i.peso} g`],[n(`rMedidas`),`${a(c,2)} × ${a(l,2)} × ${a(u,2)} cm`],[n(`rMaterial`),n(i.material)],[n(`rConector`),i.puerto],[`SIM`,`nano-SIM + eSIM`],[`Wi-Fi`,i.wifi],[`Bluetooth`,i.bt]]];return(0,t.jsxs)(w6,{titulo:n(`info`),atras:e,children:[f.map((e,r)=>(0,t.jsx)(T6,{nota:r||s?void 0:n(`gbNota`,{a:d(i.gb)}),children:e.map(([e,n])=>(0,t.jsx)(eb,{nombre:e,valor:(0,t.jsx)(`bdi`,{children:n})},e))},r)),(0,t.jsx)(`p`,{className:`ip-nota ip-centro`,children:(0,t.jsx)(`a`,{href:r.source,target:`_blank`,rel:`noopener`,children:n(`fuente`)})})]})}var hb=e=>e.lentes.filter((e,t,n)=>e.x===.5||e.x===1||e.tipo===`tele`&&n.findIndex(e=>e.tipo===`tele`)===t).sort((e,t)=>e.x===1?-1:t.x===1?1:e.x-t.x).map(e=>`${e.mp} MP`).join(` + `);function gb({atras:e}){let n=_6(),{e:r,set:i,t:a,u:o,d:s,calm:c,wa:l,num:u}=n,d=rb(r.carga,3400,c),f=o.battery;return(0,t.jsxs)(w6,{titulo:a(`bateria`),atras:e,children:[(0,t.jsxs)(T6,{t:a(`salud`),nota:a(f===null?`saludNo`:`saludSi`),children:[(0,t.jsxs)(`div`,{className:`ip-salud`,children:[(0,t.jsxs)(`svg`,{viewBox:`0 0 120 120`,"aria-hidden":!0,children:[(0,t.jsx)(`circle`,{cx:`60`,cy:`60`,r:`50`,className:`ip-aro`,strokeDasharray:f===null?`4 9`:void 0}),f!==null&&(0,t.jsx)(`circle`,{cx:`60`,cy:`60`,r:`50`,className:`ip-aro ip-lleno`,pathLength:100,strokeDasharray:`${f} 100`,transform:`rotate(-90 60 60)`})]}),(0,t.jsxs)(`p`,{children:[(0,t.jsx)(`b`,{children:f===null?(0,t.jsx)(ve,{}):`${u(f)} %`}),(0,t.jsx)(`span`,{children:a(`rSalud`)}),f===null&&(0,t.jsx)(`em`,{children:a(`consultar`)})]})]}),f===null&&(0,t.jsx)(`a`,{className:`ip-fila ip-azul`,href:l,target:`_blank`,rel:`noopener`,children:a(`preguntar`)})]}),(0,t.jsxs)(T6,{t:a(`carga`),nota:a(`cargaB`,{m:s.minutos,w:s.w}),children:[(0,t.jsxs)(`div`,{className:`ip-carga`,"data-on":r.carga||void 0,children:[(0,t.jsx)(`span`,{className:`ip-pila`,style:{"--p":r.carga?d*.5:0},children:(0,t.jsx)(nn,{})}),(0,t.jsxs)(`p`,{children:[(0,t.jsxs)(`b`,{children:[Math.round(r.carga?d*50:0),` %`]}),(0,t.jsx)(`span`,{children:a(`minutos`,{a:Math.round((r.carga?d:0)*s.minutos)})})]})]}),(0,t.jsx)(`button`,{type:`button`,className:`ip-fila ip-azul`,onClick:()=>{i({carga:!r.carga}),r.carga||n.avisa(`carga`)},children:a(r.carga?`desenchufar`:`enchufar`)})]}),(0,t.jsx)(T6,{t:a(`magsafe`),nota:a(`magsafeB`,{a:s.magsafe}),children:(0,t.jsx)(eb,{icono:(0,t.jsx)(fe,{}),color:`#e08b3e`,nombre:a(`verla`),abre:()=>n.piezas(`bateria`)})})]})}function _b({atras:e}){let n=_6(),{e:r,set:i,t:a,d:o,num:s}=n;return(0,t.jsxs)(w6,{titulo:a(`pantallaBrillo`),atras:e,children:[(0,t.jsx)(T6,{t:a(`aspecto`),children:(0,t.jsx)(`div`,{className:`ip-aspecto`,role:`radiogroup`,"aria-label":a(`aspecto`),children:[!1,!0].map(e=>(0,t.jsxs)(`button`,{type:`button`,role:`radio`,"aria-checked":r.oscuro===e,onClick:()=>i({oscuro:e}),"data-o":e||void 0,children:[(0,t.jsxs)(`span`,{"aria-hidden":!0,children:[(0,t.jsx)(`i`,{}),(0,t.jsx)(`i`,{}),(0,t.jsx)(`i`,{})]}),a(e?`oscuro`:`claro`),(0,t.jsx)(`em`,{"aria-hidden":!0,children:r.oscuro===e&&(0,t.jsx)(N,{})})]},String(e)))})}),(0,t.jsx)(T6,{t:a(`brillo`),nota:o.sol?a(`nitsB`,{a:s(o.nits),b:s(o.sol)}):a(`nitsC`,{a:s(o.nits)}),children:(0,t.jsxs)(`div`,{className:`ip-fila ip-brillo`,children:[(0,t.jsx)(dt,{"aria-hidden":!0}),(0,t.jsx)(tb,{v:r.brillo,pon:e=>i({brillo:e}),nombre:a(`brillo`)}),(0,t.jsx)(pt,{"aria-hidden":!0})]})}),o.hz>60&&(0,t.jsx)(T6,{t:a(`hz`),nota:a(`hzB`),children:(0,t.jsxs)(`div`,{className:`ip-hz`,"aria-hidden":!0,children:[(0,t.jsxs)(`p`,{children:[(0,t.jsx)(`span`,{children:`60 Hz`}),(0,t.jsx)(`i`,{"data-hz":`60`})]}),(0,t.jsxs)(`p`,{children:[(0,t.jsx)(`span`,{children:`120 Hz`}),(0,t.jsx)(`i`,{"data-hz":`120`})]})]})}),(0,t.jsx)(T6,{t:a(`oled`),nota:a(`oledB`),children:(0,t.jsxs)(`div`,{className:`ip-oled`,"aria-hidden":!0,children:[(0,t.jsx)(`i`,{}),(0,t.jsx)(`i`,{}),(0,t.jsx)(`i`,{}),(0,t.jsx)(`i`,{}),(0,t.jsx)(`i`,{})]})}),n.m.siempre&&(0,t.jsx)(T6,{t:a(`siempre`),nota:a(`siempreB`),children:(0,t.jsx)(`button`,{type:`button`,className:`ip-fila ip-azul`,onClick:()=>i({fase:`dormido`,centro:!1}),children:a(`bloquear`)})})]})}function vb({atras:e}){let n=_6(),{t:r,e:i}=n,a=i.aviso?.q;return(0,t.jsx)(w6,{titulo:r(`faceid`),atras:e,children:(0,t.jsxs)(T6,{nota:r(`faceB`),children:[(0,t.jsxs)(`div`,{className:`ip-cara`,"data-q":a,children:[(0,t.jsx)(tt,{"aria-hidden":!0}),(0,t.jsx)(`p`,{role:`status`,children:a===`mirando`?r(`mirando`):a===`cara`?r(`reconocido`):``})]}),(0,t.jsx)(`button`,{type:`button`,className:`ip-fila ip-azul`,onClick:()=>{n.avisa(`mirando`),setTimeout(()=>n.avisa(`cara`),n.calm?200:1300)},children:r(`probar`)})]})})}var yb=(e,t)=>{let n=[...e.lentes].reverse().find(e=>e.x<=t+.001)??e.lentes[0];return n.mm*t/n.x},bb=()=>{let e=_6();return(0,t.jsx)(nb,{suave:!0,onClick:()=>e.abre(`camara`),children:e.t(`abrirCamara`)})},xb={v:`0`,pila:[],nuevo:!0,dado:!0,otra:null},Sb=(e,t,n)=>n===`+`?e+t:n===`−`?e-t:n===`×`?e*t:t===0?NaN:e/t,Cb=e=>e===`×`||e===`÷`?2:1,wb=e=>String(+e.toPrecision(12));function Tb(e,t){if(t===`AC`)return xb;let n=parseFloat(e.v),r=[...e.pila],i=r.at(-1),a=(e,t)=>{for(;r.length&&Cb(r.at(-1)[1])>=t;){let[t,n]=r.pop();e=Sb(t,e,n)}return e};if(/^\d$/.test(t))return e.nuevo?{...e,v:t,nuevo:!1,dado:!0}:e.v.replace(/\D/g,``).length>=9?e:{...e,v:e.v===`0`?t:e.v===`-0`?`-`+t:e.v+t};if(t===`,`)return e.nuevo?{...e,v:`0.`,nuevo:!1,dado:!0}:e.v.includes(`.`)?e:{...e,v:e.v+`.`};if(t===`±`)return e.dado?{...e,v:e.v.startsWith(`-`)?e.v.slice(1):`-`+e.v}:{...e,v:`-0`,nuevo:!1,dado:!0};if(t===`%`)return{...e,v:wb(i&&Cb(i[1])===1?i[0]*n/100:n/100),nuevo:!0,dado:!0};if(t===`=`)return i?{...xb,v:wb(a(n,1)),otra:[i[1],n]}:e.otra?{...e,v:wb(Sb(n,e.otra[1],e.otra[0])),nuevo:!0}:{...e,nuevo:!0};let o=a(e.dado||!i?n:r.pop()[0],Cb(t));return{v:wb(o),pila:[...r,[o,t]],nuevo:!0,dado:!1,otra:null}}var Eb={ajustes:pb,bateria:pb,funciones:function(){let e=_6(),{t:n,d:r,num:i,set:a}=e,o=r.lentes.find(e=>e.x===1),s=e=>r.extra.includes(e),c=[[`pantalla`,n(`pulgadas`,{a:i(r.pulgadas,1)}),r.hz>60?n(`hzB`):n(`oledB`),st,`#007aff`,()=>e.abre(`ajustes`,`pantalla`)],[`cam`,n(`camT`,{a:o.mp}),r.optico>1?n(`camB`,{a:r.optico}):n(`camB2`),j,`#5b6070`,()=>e.abre(`camara`)],...s(`isla`)?[[`isla`,n(`isla`),n(`islaB`),Ee,`#111318`,()=>{a(e=>({crono:e.crono.desde?e.crono:{...e.crono,desde:Date.now()}})),e.inicio()}]]:[],...s(`siempre`)?[[`siempre`,n(`siempre`),n(`siempreB`),z,`#5e5ce6`,()=>a({fase:`dormido`}),n(`bloquear`)]]:[],[`chip`,n(`chipT`,{a:r.chip}),n(`chipB`,{c:r.cpu,g:r.gpu}),ie,`#30a46c`,()=>e.piezas(`placa`),n(`verla`)],[`carga`,n(`carga`),n(`cargaF`,{m:r.minutos}),nn,`#34c759`,()=>e.abre(`ajustes`,`bateria`)],[`face`,`Face ID`,n(`faceF`),tt,`#34c759`,()=>e.abre(`ajustes`,`faceid`)],[`luz`,n(`linterna`),n(`linternaB`),L,`#ff9500`,()=>{a({linterna:!0}),e.avisa(`linterna`)}],...s(`accion`)?[[`accion`,n(`accion`),n(`accionB`),R,`#ff375f`,null]]:[],...s(`boton`)?[[`boton`,n(`boton`),n(`botonB`),F,`#ff375f`,null]]:[],...s(`control`)?[[`control`,n(`control`),n(`controlB`),an,`#5b6070`,()=>e.abre(`camara`)]]:[]];return(0,t.jsxs)(w6,{titulo:n(`funciones`),className:`ip-funciones`,children:[c.map(([e,r,i,a,o,s,c])=>(0,t.jsxs)(`article`,{className:`ip-carta`,children:[(0,t.jsx)(E6,{color:o,children:(0,t.jsx)(a,{})}),(0,t.jsx)(`h3`,{children:r}),(0,t.jsx)(`p`,{children:i}),s&&(0,t.jsx)(nb,{suave:!0,onClick:s,children:c??n(`probar`)})]},e)),(0,t.jsx)(nb,{suave:!0,onClick:()=>e.abre(`ajustes`,`info`),children:n(`verTodo`)})]})},camara:function(){let n=_6(),{t:r,d:i,e:a,set:o,num:s}=n,[c,l]=(0,e.useState)(1),[u,d]=(0,e.useState)(0),[f,p]=(0,e.useState)(!1),m=(0,e.useRef)(null),h=Math.log(i.digital/.5),g=[...i.lentes].reverse().find(e=>e.x<=c+.001),_=e=>l(Math.min(i.digital,Math.max(.5,e))),v=e=>`${s(Math.round(e*10)/10)}x`,y=()=>{d(e=>e+1),o(e=>({fotos:[...e.fotos,c].slice(-11)})),f&&n.avisa(`linterna`)},b=e=>{m.current={x:e.clientX,z:c,far:!1}},x=e=>{let t=m.current;if(!t)return;let r=(e.clientX-t.x)/C6(e.currentTarget)*(n.dir===`rtl`?1:-1);if(Math.abs(r)>5&&!t.far){t.far=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}t.far&&_(t.z*Math.exp(r/200*h*.7))},S=()=>{m.current=null};return(0,t.jsxs)(`div`,{className:`ip-camara`,children:[(0,t.jsx)(`div`,{className:`ip-cam-arriba`,children:(0,t.jsx)(`button`,{type:`button`,"aria-pressed":f,"aria-label":r(`flash`),onClick:()=>p(e=>!e),children:f?(0,t.jsx)(nn,{}):(0,t.jsx)(en,{})})}),(0,t.jsxs)(`div`,{className:`ip-visor`,onWheel:e=>_(c*Math.exp(-e.deltaY*.0015)),onPointerDown:b,onPointerMove:x,onPointerUp:S,onPointerCancel:S,children:[(0,t.jsx)(db,{mm:yb(i,c),suave:!m.current?.far}),(0,t.jsx)(`p`,{className:`ip-papel`,children:r(`papel`)}),u>0&&(0,t.jsx)(`i`,{className:`ip-parpado`,"aria-hidden":!0},u),(0,t.jsx)(`div`,{className:`ip-zoom`,role:`group`,"aria-label":r(`zoom`),children:i.lentes.map(e=>{let n=e===g;return(0,t.jsx)(`button`,{type:`button`,"aria-pressed":n,onClick:()=>_(e.x),children:n?v(c):s(e.x)},e.x)})})]}),(0,t.jsx)(`p`,{className:`ip-lente`,role:`status`,children:(0,t.jsxs)(`bdi`,{children:[r(g.tipo),` · `,Math.round(yb(i,c)),` mm`,c>g.x*1.04&&c>i.lentes.at(-1).x?` · ${r(`digital`)}`:``]})}),(0,t.jsxs)(`div`,{className:`ip-cam-abajo`,children:[(0,t.jsx)(`button`,{type:`button`,className:`ip-ultima`,"aria-label":r(`ultima`),onClick:()=>n.abre(`fotos`,a.fotos.length?`v`+(a.fotos.length-1):``),children:a.fotos.length?(0,t.jsx)(db,{mm:yb(i,a.fotos.at(-1))}):(0,t.jsx)(`img`,{src:n.u.img,alt:``,style:{background:n.fondo}})}),(0,t.jsx)(`button`,{type:`button`,className:`ip-disparo`,"aria-label":r(`hacerFoto`),onClick:y,children:(0,t.jsx)(`i`,{})}),(0,t.jsx)(`span`,{className:`ip-ultima`,"aria-hidden":!0})]}),(0,t.jsx)(`p`,{className:`ip-modo`,"aria-hidden":!0,children:r(`foto`)})]})},fotos:function(){let{t:e,u:n,e:r,set:i,d:a,fondo:o,num:s}=_6(),c=r.pag.startsWith(`v`)?+r.pag.slice(1):null,l=r.pag===`s`?`s`:c!==null&&r.fotos[c]?c:null;return l===null?(0,t.jsxs)(w6,{titulo:e(`fotos`),className:`ip-fotos`,children:[(0,t.jsxs)(`div`,{className:`ip-mosaico`,children:[(0,t.jsx)(`button`,{type:`button`,className:`ip-grande`,"aria-label":e(`suFoto`),onClick:()=>i({pag:`s`}),children:(0,t.jsx)(`img`,{src:n.img,alt:``,style:{background:o}})}),r.fotos.map((n,r)=>(0,t.jsx)(`button`,{type:`button`,"aria-label":`${e(`tuFoto`)} ${r+1}, ${s(n)}x`,onClick:()=>i({pag:`v`+r}),children:(0,t.jsx)(db,{mm:yb(a,n)})},r))]}),(0,t.jsxs)(`div`,{className:`ip-vacio`,children:[(0,t.jsx)(ce,{"aria-hidden":!0}),(0,t.jsx)(`p`,{children:e(`camaraB`)}),(0,t.jsx)(bb,{})]})]}):(0,t.jsxs)(`div`,{className:`ip-foto`,children:[(0,t.jsxs)(`header`,{children:[(0,t.jsx)(`button`,{type:`button`,className:`ip-atras`,onClick:()=>i({pag:``}),"aria-label":e(`atras`),children:(0,t.jsx)(Tt,{"aria-hidden":!0})}),(0,t.jsx)(`b`,{children:l===`s`?e(`suFoto`):`${e(`tuFoto`)} · ${s(r.fotos[l])}x`}),l===`s`?(0,t.jsx)(`i`,{}):(0,t.jsx)(`button`,{type:`button`,className:`ip-atras`,"aria-label":e(`borrar`),onClick:()=>i(e=>({fotos:e.fotos.filter((e,t)=>t!==l),pag:``})),children:(0,t.jsx)(_t,{"aria-hidden":!0})})]}),(0,t.jsx)(`div`,{children:l===`s`?(0,t.jsx)(`img`,{src:n.img,alt:e(`suFoto`),style:{background:o}}):(0,t.jsx)(db,{mm:yb(a,r.fotos[l]),className:`ip-34`})})]})},reloj:function(){let{t:n,e:r,set:i,locale:a,m:o}=_6(),s=r.crono,c=r.pag===`hora`,l=v6(),[,u]=(0,e.useState)(0);(0,e.useEffect)(()=>{if(!s.desde||c)return;let e=setInterval(()=>u(e=>e+1),47);return()=>clearInterval(e)},[s.desde,c]);let d=b6(s),f=(l.getHours()%12+l.getMinutes()/60)*30;return(0,t.jsxs)(`div`,{className:`ip-reloj`,children:[c?(0,t.jsxs)(`div`,{className:`ip-esfera`,children:[(0,t.jsxs)(`svg`,{viewBox:`0 0 200 200`,"aria-hidden":!0,children:[(0,t.jsx)(`circle`,{cx:`100`,cy:`100`,r:`96`}),Array.from({length:60},(e,n)=>(0,t.jsx)(`path`,{d:`M100 8v${n%5?5:11}`,strokeWidth:n%5?1.2:2.6,transform:`rotate(${n*6} 100 100)`},n)),(0,t.jsx)(`path`,{className:`a`,d:`M100 108V54`,transform:`rotate(${f} 100 100)`}),(0,t.jsx)(`path`,{className:`b`,d:`M100 110V26`,transform:`rotate(${l.getMinutes()*6+l.getSeconds()/10} 100 100)`}),(0,t.jsx)(`path`,{className:`c`,d:`M100 120V18`,transform:`rotate(${l.getSeconds()*6} 100 100)`})]}),(0,t.jsx)(`b`,{children:y6(l,a)}),(0,t.jsx)(`span`,{children:`Almansa`})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(`p`,{className:`ip-cuenta`,role:`timer`,dir:`ltr`,children:x6(d)}),(0,t.jsxs)(`div`,{className:`ip-mandos`,children:[(0,t.jsx)(`button`,{type:`button`,onClick:()=>i({crono:s.desde?{...s,vueltas:[d,...s.vueltas].slice(0,20)}:{desde:null,antes:0,vueltas:[]}}),disabled:!d,children:n(s.desde?`vuelta`:`ceroCrono`)}),(0,t.jsx)(`button`,{type:`button`,"data-si":!s.desde||void 0,"data-no":!!s.desde||void 0,onClick:()=>i({crono:s.desde?{...s,desde:null,antes:d}:{...s,desde:Date.now()}}),children:n(s.desde?`parar`:`iniciar`)})]}),(0,t.jsx)(`ol`,{className:`ip-vueltas`,dir:`ltr`,children:s.vueltas.map((e,n)=>(0,t.jsxs)(`li`,{children:[(0,t.jsx)(`span`,{children:s.vueltas.length-n}),(0,t.jsx)(`span`,{children:x6(e-(s.vueltas[n+1]??0))})]},s.vueltas.length-n))}),o.isla&&!s.vueltas.length&&(0,t.jsx)(`p`,{className:`ip-pista`,children:n(`cronoB`)})]}),(0,t.jsx)(`nav`,{className:`ip-pie`,children:[`hora`,`crono`].map(e=>(0,t.jsx)(`button`,{type:`button`,"aria-pressed":c===(e===`hora`),onClick:()=>i({pag:e===`hora`?`hora`:``}),children:n(e)},e))})]})},calculadora:function(){let{t:n,locale:r}=_6(),[i,a]=(0,e.useState)(xb),o=parseFloat(i.v),s=new Intl.NumberFormat(r).format(1.1)[1],c=isFinite(o)?Math.abs(o)>=1e12||o!==0&&Math.abs(o)<1e-7?o.toExponential(4).replace(`.`,s):new Intl.NumberFormat(r,{maximumFractionDigits:8,minimumFractionDigits:/\.\d+$/.test(i.v)&&!i.nuevo?i.v.split(`.`)[1].length:0}).format(o)+(i.v.endsWith(`.`)?s:``):`Error`;return(0,t.jsxs)(`div`,{className:`ip-calc`,dir:`ltr`,children:[(0,t.jsx)(`output`,{"aria-live":`polite`,style:{fontSize:`${Math.min(84,84*7.2/Math.max(7.2,c.length))}px`},children:c}),(0,t.jsx)(`div`,{role:`group`,"aria-label":n(`calculadora`),children:[`AC`,`±`,`%`,`÷`,`7`,`8`,`9`,`×`,`4`,`5`,`6`,`−`,`1`,`2`,`3`,`+`,`0`,`,`,`=`].map(e=>(0,t.jsx)(`button`,{type:`button`,"data-k":/\d|,/.test(e)?void 0:/[÷×−+=]/.test(e)?`op`:`fn`,"data-cero":e===`0`||void 0,"aria-pressed":!i.dado&&i.pila.at(-1)?.[1]===e||void 0,onClick:()=>a(t=>Tb(t,e)),children:e===`,`?s:e},e))})]})},mensajes:function(){let{t:n,u:r,precio:i,gb:a,wa:o,calm:s}=_6(),[c,l]=(0,e.useState)([]),[u,d]=(0,e.useState)(!1),f=(0,e.useRef)(null),p=e=>e===1?i?n(`a1`,{a:i}):n(`aNo`):e===2?r.battery===null?n(`aNo`):n(r.newBattery?`a2n`:`a2`,{a:`${r.battery} %`}):e===3?a?n(`a3`,{a}):n(`aNo`):n(e===4?r.newBattery?`a4`:`a4s`:e===6?r.newBattery?`a6`:`aNo`:`a5`),m=e=>e===5||e===1&&!i||e===2&&r.battery===null||e===3&&!a||e===6&&!r.newBattery,h=e=>{l(t=>[...t,e]),d(!0),setTimeout(()=>d(!1),s?0:900)};(0,e.useEffect)(()=>{let e=f.current?.parentElement;e?.scrollTo({top:e.scrollHeight,behavior:s?`auto`:`smooth`})},[c,u,s]);let g=[1,6,2,3,4,5].filter(e=>!c.includes(e));return(0,t.jsxs)(`div`,{className:`ip-chat`,children:[(0,t.jsxs)(`header`,{children:[(0,t.jsx)(`img`,{src:`img/almantec-castillo.webp?v=e12f63f2`,alt:``}),(0,t.jsx)(`b`,{children:`Almantec`}),(0,t.jsx)(`small`,{children:n(`auto`)})]}),(0,t.jsxs)(`div`,{className:`ip-rueda`,tabIndex:-1,children:[(0,t.jsxs)(`div`,{className:`ip-burbujas`,"aria-live":`polite`,children:[(0,t.jsx)(`p`,{className:`de`,children:n(`hola`,{n:r.name})}),c.map((e,r)=>{let i=u&&r===c.length-1;return(0,t.jsxs)(`div`,{children:[(0,t.jsx)(`p`,{className:`yo`,children:n(`q${e}`)}),i?(0,t.jsxs)(`p`,{className:`de ip-escribe`,"aria-hidden":!0,children:[(0,t.jsx)(`i`,{}),(0,t.jsx)(`i`,{}),(0,t.jsx)(`i`,{})]}):(0,t.jsxs)(`p`,{className:`de`,children:[p(e),m(e)&&(0,t.jsx)(`a`,{href:o,target:`_blank`,rel:`noopener`,children:n(`seguirWa`)})]})]},e)})]}),(0,t.jsx)(`div`,{ref:f})]}),(0,t.jsxs)(`footer`,{children:[g.map(e=>(0,t.jsx)(`button`,{type:`button`,onClick:()=>h(e),disabled:u,children:n(`q${e}`)},e)),(0,t.jsx)(`a`,{href:o,target:`_blank`,rel:`noopener`,children:n(`seguirWa`)})]})]})},telefono:function(){let{t:e,wa:n}=_6();return(0,t.jsxs)(`div`,{className:`ip-contacto`,children:[(0,t.jsx)(`img`,{src:`img/almantec-castillo.webp?v=e12f63f2`,alt:``}),(0,t.jsx)(`h2`,{children:`Almantec`}),(0,t.jsx)(`p`,{children:e(`tiendaB`)}),(0,t.jsx)(`p`,{className:`ip-numero`,dir:`ltr`,children:fb}),(0,t.jsx)(`a`,{className:`ip-llamar`,href:`tel:+34644119250`,"aria-label":`${e(`llamar`)}: ${fb}`,children:(0,t.jsx)(`svg`,{viewBox:`0 0 60 60`,"aria-hidden":!0,children:(0,t.jsx)(`path`,{d:cb,fill:`currentColor`})})}),(0,t.jsx)(`span`,{"aria-hidden":!0,children:e(`llamar`)}),(0,t.jsxs)(nb,{suave:!0,href:n,fuera:!0,children:[(0,t.jsx)(ve,{}),e(`escribir`)]})]})},tienda:function(){let e=_6(),{t:n}=e;return(0,t.jsxs)(`div`,{className:`ip-tienda`,children:[(0,t.jsx)(`img`,{src:`img/almantec-castillo.webp?v=e12f63f2`,alt:``}),(0,t.jsx)(`b`,{children:`ALMANTEC`}),(0,t.jsx)(`p`,{children:n(`tiendaB`)}),(0,t.jsx)(`nav`,{children:[[`moviles`,`nuevos`,st],[`segunda-mano`,`usados`,at],[`accesorios`,`accesorios`,nn],[`reparaciones`,`arreglos`,B]].map(([r,i,a])=>(0,t.jsxs)(`button`,{type:`button`,onClick:()=>e.tienda(r),children:[(0,t.jsx)(a,{"aria-hidden":!0}),n(i)]},r))}),(0,t.jsx)(`small`,{children:n(`irA`)})]})}},e8=[`camara`,`reloj`,`calculadora`],t8={"18-pro":[`#0a1c4a`,`#2f6fd0`,`#c4e6ff`,`#0e2a5c`,`#07183a`],"14-pro-max":[`#171a26`,`#59617c`,`#f1dcc6`,`#2b3042`,`#141722`],"14-pro":[`#1a0f33`,`#6a45a8`,`#ffb3b0`,`#2f1c56`,`#160c2c`],"14-pro Oro":[`#2a1709`,`#c27a2c`,`#ffe9ad`,`#57330f`,`#2a1707`],14:[`#33204d`,`#c65b79`,`#ffdf9e`,`#4a2748`,`#25122b`],"14 Azul":[`#0c2a78`,`#3f74d6`,`#ffc3a3`,`#1b3a86`,`#0a1d4e`],"14 Púrpura":[`#241a4d`,`#8a72d6`,`#dff4c0`,`#3a2d70`,`#1b1340`]},n8=e=>t8[`${e.text} ${e.color}`]?`${e.text} ${e.color}`:e.text,r8=(e,t,n,r,i=5)=>{let a=(t-e)/(r*2-1),o=``;for(let t=0;t<r*2-1;t++)o+=`V${t%2?n:n-i}H${(e+a*(t+1)).toFixed(1)}`;return o},i8=`M96 640V566${r8(96,132,560,4)}V572${r8(132,156,572,3,4)}V556${r8(156,180,556,3,4)}V486${r8(180,230,484,5,6)}V556${r8(230,254,556,3,4)}V572${r8(254,276,572,3,4)}V566${r8(276,310,562,4)}V640Z`,a8=`M-20 700C30 690 52 656 84 634c14-9 22-6 34-14 20-3 40 4 62-3 26-7 58 2 84 0 24 1 42 8 60 18 34 20 62 50 116 60V900H-20Z`,o8=(0,e.memo)(function({k:e,bajo:n=!1}){let[r,i,a,o,s]=t8[e],c=`fo${Object.keys(t8).indexOf(e)}${n?`b`:``}`;return(0,t.jsxs)(`svg`,{className:`ip-fondo`,viewBox:`0 0 400 870`,preserveAspectRatio:`xMidYMax slice`,"aria-hidden":!0,children:[(0,t.jsxs)(`defs`,{children:[(0,t.jsxs)(`linearGradient`,{id:c,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,t.jsx)(`stop`,{stopColor:r}),(0,t.jsx)(`stop`,{offset:`.48`,stopColor:i}),(0,t.jsx)(`stop`,{offset:`.8`,stopColor:a})]}),(0,t.jsxs)(`radialGradient`,{id:c+`s`,cx:`.5`,cy:`.5`,r:`.5`,children:[(0,t.jsx)(`stop`,{stopColor:`#fff`,stopOpacity:`.9`}),(0,t.jsx)(`stop`,{offset:`.3`,stopColor:a,stopOpacity:`.7`}),(0,t.jsx)(`stop`,{offset:`1`,stopColor:a,stopOpacity:`0`})]}),(0,t.jsxs)(`linearGradient`,{id:c+`p`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[(0,t.jsx)(`stop`,{stopColor:o}),(0,t.jsx)(`stop`,{offset:`1`,stopColor:s})]})]}),(0,t.jsx)(`rect`,{width:`400`,height:`870`,fill:`url(#${c})`}),(0,t.jsxs)(`g`,{transform:n?void 0:`translate(40 146) scale(.8)`,children:[(0,t.jsx)(`circle`,{cx:`300`,cy:`560`,r:`190`,fill:`url(#${c}s)`}),(0,t.jsx)(`circle`,{cx:`300`,cy:`560`,r:`34`,fill:`#fff`,opacity:`.92`}),(0,t.jsx)(`path`,{d:`M-80 660c70-40 120-54 210-72 48-20 84 4 130-16 50-22 130 2 220 40V900H-80Z`,fill:i,opacity:`.55`}),(0,t.jsx)(`path`,{d:`M-80 690c90-50 180-24 260-48 70-26 180 16 300-22V900H-80Z`,fill:o,opacity:`.5`}),(0,t.jsx)(`path`,{d:i8,fill:`url(#${c}p)`}),(0,t.jsx)(`path`,{d:`M205 478V440`,stroke:o,strokeWidth:`2.400`}),(0,t.jsx)(`path`,{d:`M206 441c8-4 12 4 22 0v14c-10 4-14-4-22 0z`,fill:`#fff`,opacity:`.9`}),(0,t.jsxs)(`g`,{fill:a,opacity:`.95`,children:[(0,t.jsx)(`path`,{d:`M198 520v-9a4 4 0 0 1 8 0v9z`}),(0,t.jsx)(`path`,{d:`M211 520v-9a4 4 0 0 1 8 0v9z`,opacity:`.55`}),(0,t.jsx)(`path`,{d:`M110 592v-7a3 3 0 0 1 6 0v7z`}),(0,t.jsx)(`path`,{d:`M290 594v-7a3 3 0 0 1 6 0v7z`,opacity:`.7`})]}),(0,t.jsx)(`path`,{d:a8,fill:`url(#${c}p)`,transform:`translate(-60 0) scale(1.3 1)`})]}),(0,t.jsx)(`path`,{d:`M-10 742c80-34 150 6 230-14 70-18 130-14 190 8V880H-10Z`,fill:s,opacity:`.85`}),(0,t.jsx)(`path`,{d:`M-10 800c90-26 170 14 250-6 60-14 110-8 170 4v90H-10Z`,fill:`#000`,opacity:`.28`})]})}),s8=/^(Mac|iP)/.test(navigator.platform);function c8(t,n){let r=(0,e.useRef)(null);return{onPointerDown:e=>{e.button||(r.current={x:e.clientX,y:e.clientY,far:!1})},onPointerMove:e=>{if(!r.current)return;let n=(e.clientY-r.current.y)/C6(e.currentTarget);if(Math.abs(n)>5&&!r.current.far){r.current.far=!0;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}}r.current.far&&t(n)},onPointerUp:e=>{let t=r.current;r.current=null,t&&n((e.clientY-t.y)/C6(e.currentTarget),!t.far)},onPointerCancel:()=>{r.current&&(r.current=null,n(0,!1))}}}function l8(){let n=_6(),{e:r,set:i,u:a,m:o,dir:s,t:c}=n,l=r.fase!==`apagado`&&r.fase!==`arranca`,u=r.fase===`bloqueado`||r.fase===`dormido`,d=(0,e.useRef)(null),[f,p]=(0,e.useState)(null),m=(0,e.useRef)(null);(0,e.useLayoutEffect)(()=>{m.current&&m.current!==r.app&&!r.app&&p(m.current),r.app&&p(null),m.current=r.app},[r.app]),(0,e.useEffect)(()=>{if(!f)return;let e=setTimeout(()=>p(null),n.calm?0:420);return()=>clearTimeout(e)},[f,n.calm]);let h=r.app??f,g=!!r.app&&e8.includes(r.app),_=c8(e=>d.current?.style.setProperty(`--tira`,String(Math.min(1,Math.max(0,-e/260)))),(e,t)=>{d.current?.style.setProperty(`--tira`,`0`),!t&&e<-38&&n.inicio()}),v=c8(()=>{},(e,t)=>{!t&&e>20&&i({centro:!0})});return(0,t.jsxs)(`div`,{ref:d,className:`ip`,dir:s,"data-suya":s8||void 0,"data-fase":r.fase,"data-isla":o.isla||void 0,"data-app":r.app??void 0,"data-oscuro":r.oscuro||g||void 0,style:{width:o.pt[0],height:o.pt[1],borderRadius:o.radio-5,clipPath:`inset(0 round ${o.radio-5}px)`,"--arriba":o.isla?`59px`:`47px`,"--ancho":o.pt[0]+`px`,"--alto":o.pt[1]+`px`},children:[r.fase===`arranca`&&(0,t.jsx)(u8,{}),l&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(o8,{k:n8(a)}),(0,t.jsx)(`div`,{className:`ip-casa`,inert:u||!!r.app||r.centro||void 0,children:(0,t.jsx)(h8,{})}),h&&(0,t.jsx)(g8,{app:h,fuera:!r.app},h),!u&&!r.centro&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(`button`,{type:`button`,className:`ip-abre-centro`,"aria-label":c(`centro`),onClick:()=>i({centro:!0}),...v}),(r.app||f)&&(0,t.jsx)(`button`,{type:`button`,className:`ip-tirador`,"aria-label":c(`inicio`),onClick:()=>n.inicio(),..._,children:(0,t.jsx)(`i`,{})})]}),(0,t.jsx)(f8,{}),r.centro&&!u&&(0,t.jsx)(_8,{}),(0,t.jsx)(d8,{}),(0,t.jsx)(v8,{}),r.apagando&&(0,t.jsx)(y8,{})]}),o.isla?(0,t.jsx)(S8,{}):(0,t.jsx)(C8,{}),l&&(0,t.jsx)(`div`,{className:`ip-velo`,style:{opacity:(1-r.brillo)**1.4*.82},"aria-hidden":!0}),(0,t.jsx)(`i`,{className:`ip-niebla`,"aria-hidden":!0})]})}var u8=()=>(0,t.jsxs)(`div`,{className:`ip-arranque`,children:[(0,t.jsx)(`img`,{src:`img/almantec-castillo.webp?v=e12f63f2`,alt:`Almantec`}),(0,t.jsx)(`i`,{"aria-hidden":!0})]});function d8(){let{e,locale:n,m:r}=_6(),i=v6(),a=e.fase!==`abierto`,o=a||!e.app||e.oscuro||e8.includes(e.app)||e.app===`tienda`||e.centro;return(0,t.jsxs)(`div`,{className:`ip-estado`,"data-clara":o||void 0,"data-oculta":e.fase===`dormido`||void 0,"aria-hidden":!0,children:[(0,t.jsx)(`b`,{children:a?``:y6(i,n)}),(0,t.jsxs)(`span`,{children:[e.silencio&&!r.isla&&(0,t.jsx)(T,{}),e.avion?(0,t.jsx)(V,{fill:`currentColor`}):(0,t.jsx)(`svg`,{viewBox:`0 0 20 13`,className:`ip-senal`,children:[0,1,2,3].map(e=>(0,t.jsx)(`rect`,{x:e*5.1,y:9-e*3,width:`3.4`,height:4+e*3,rx:`1`},e))}),e.wifi&&!e.avion&&(0,t.jsx)(`svg`,{viewBox:`0 0 18 13`,className:`ip-wifi`,children:(0,t.jsx)(`path`,{d:`M9 2.600c2.700 0 5.100 1 6.900 2.800l1.200-1.300C15 2 12.100.8 9 .8S3 2 .900 4.100l1.200 1.300C3.900 3.600 6.300 2.600 9 2.600zm0 3.900c1.600 0 3 .6 4.100 1.700l1.200-1.300C12.900 5.500 11.100 4.700 9 4.700s-3.900.8-5.300 2.200l1.200 1.300C6 7.100 7.400 6.500 9 6.500zm0 3.900l2.500-1.300C10.900 8.600 10 8.300 9 8.300s-1.900.3-2.500.8L9 12.200z`})}),(0,t.jsxs)(`svg`,{viewBox:`0 0 28 13`,className:`ip-bat`,children:[(0,t.jsx)(`rect`,{x:`.6`,y:`.6`,width:`23.800`,height:`11.800`,rx:`3.700`,fill:`none`,stroke:`currentColor`,strokeOpacity:`.45`,strokeWidth:`1.200`}),(0,t.jsx)(`rect`,{x:`2.200`,y:`2.200`,width:`20.600`,height:`8.600`,rx:`2.300`,fill:e.carga?`#34c759`:`currentColor`}),(0,t.jsx)(`path`,{d:`M25.900 4.300v4.400c1-.4 1.600-1.200 1.600-2.200s-.6-1.800-1.600-2.200z`,opacity:`.5`})]})]})]})}function f8(){let n=_6(),{e:r,set:i,t:a,locale:o,u:s,m:c,calm:l}=n,u=v6(1e3),d=(0,e.useRef)(null),f=r.fase===`bloqueado`||r.fase===`dormido`,p=()=>i({fase:`abierto`}),m=c8(e=>{let t=d.current;t&&(t.style.transition=`none`,t.style.transform=`translateY(${Math.min(0,e)}px)`,t.style.opacity=String(1+Math.min(0,e)/900))},(e,t)=>{let n=d.current;n&&(n.style.transition=``,n.style.transform=``,n.style.opacity=``),t?r.fase===`dormido`&&i({fase:`bloqueado`}):e<-90&&p()}),h=new Intl.DateTimeFormat(o,{weekday:`long`,day:`numeric`,month:`long`}).format(u),g=r.fase===`dormido`;return(0,t.jsxs)(`div`,{ref:d,className:`ip-bloqueo`,"data-fuera":!f||void 0,inert:!f||void 0,"data-dormido":g||void 0,...m,children:[(0,t.jsx)(o8,{k:n8(s),bajo:!0}),(0,t.jsx)(`i`,{className:`ip-sombra`,"aria-hidden":!0}),(0,t.jsx)(`span`,{className:`ip-candado`,"aria-hidden":!0,children:r.aviso?.q===`cara`?(0,t.jsx)(me,{}):(0,t.jsx)(ge,{})}),(0,t.jsx)(`p`,{className:`ip-fecha`,children:h}),(0,t.jsx)(`p`,{className:`ip-hora`,children:y6(u,o)}),!g&&(0,t.jsxs)(`button`,{type:`button`,className:`ip-aviso`,onClick:p,children:[(0,t.jsx)(`span`,{className:`ip-mini`,children:(0,t.jsx)(lb,{a:`tienda`})}),(0,t.jsxs)(`span`,{children:[(0,t.jsxs)(`b`,{children:[`Almantec`,(0,t.jsx)(`small`,{children:a(`ahora`)})]}),a(`aviso`,{n:s.name})]})]}),(0,t.jsxs)(`div`,{className:`ip-lados`,children:[(0,t.jsx)(`button`,{type:`button`,"aria-pressed":r.linterna,"aria-label":a(`linterna`),onClick:()=>{i({linterna:!r.linterna}),r.linterna||n.avisa(`linterna`)},children:(0,t.jsx)(L,{fill:`currentColor`})}),(0,t.jsx)(`button`,{type:`button`,"aria-label":a(`camara`),onClick:()=>{p(),n.abre(`camara`)},children:(0,t.jsx)(j,{})})]}),(0,t.jsxs)(`button`,{type:`button`,className:`ip-desliza`,onClick:()=>g?i({fase:`bloqueado`}):p(),children:[(0,t.jsx)(`span`,{children:a(`desliza`)}),(0,t.jsx)(`i`,{"data-calm":l||void 0})]}),g&&(0,t.jsx)(`i`,{className:`ip-noche`,"data-negra":!c.siempre||void 0,"aria-hidden":!0})]})}var p8=[`funciones`,`piezas`,`bateria`,`fotos`,`reloj`,`calculadora`,`tienda`],m8=[`telefono`,`mensajes`,`camara`,`ajustes`],h8=(0,e.memo)(function(){let e=_6(),{t:n,u:r,d:i,color:a,precio:o,gb:s,wa:c,num:l}=e,u=(t,n)=>t===`piezas`?e.piezas():t===`bateria`?e.abre(`ajustes`,`bateria`,n):e.abre(t,``,n),d=(e,r=!0)=>(0,t.jsxs)(`button`,{type:`button`,className:`ip-app`,"data-id":e,onClick:()=>u(e,e),"aria-label":n(e),children:[(0,t.jsx)(`span`,{className:`ip-icono`,children:(0,t.jsx)(lb,{a:e})}),r&&(0,t.jsx)(`span`,{className:`ip-rotulo`,children:n(e)})]},e),f=r.battery;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(`div`,{className:`ip-rejilla`,children:[(0,t.jsxs)(`button`,{type:`button`,className:`ip-widget`,"data-id":`w1`,onClick:()=>e.abre(`ajustes`,`info`,`w1`),children:[(0,t.jsxs)(`span`,{className:`ip-w ip-w1`,style:{"--c":e.fondo},children:[(0,t.jsx)(`img`,{src:r.img,alt:``}),(0,t.jsxs)(`span`,{children:[(0,t.jsx)(`b`,{children:(0,t.jsx)(`bdi`,{children:r.name.replace(`iPhone `,``)})}),(0,t.jsx)(`small`,{children:s?(0,t.jsx)(`bdi`,{children:s}):a})]})]}),(0,t.jsx)(`span`,{className:`ip-rotulo`,children:n(`esteIphone`)})]}),(0,t.jsxs)(`button`,{type:`button`,className:`ip-widget`,"data-id":`w2`,onClick:()=>e.abre(`ajustes`,`bateria`,`w2`),children:[(0,t.jsxs)(`span`,{className:`ip-w ip-w2`,children:[(0,t.jsxs)(`svg`,{viewBox:`0 0 80 80`,"aria-hidden":!0,children:[(0,t.jsx)(`circle`,{cx:`40`,cy:`40`,r:`33`,className:`ip-aro`,strokeDasharray:f===null?`3.500 8.100`:void 0}),f!==null&&(0,t.jsx)(`circle`,{cx:`40`,cy:`40`,r:`33`,className:`ip-aro ip-lleno`,pathLength:100,strokeDasharray:`${f} 100`,transform:`rotate(-90 40 40)`}),(0,t.jsx)(`path`,{d:`M44 20L28 43h10.500L36 60l16-24H41.500z`})]}),(0,t.jsxs)(`span`,{children:[(0,t.jsx)(`b`,{children:f===null?n(`consultar`):`${l(f)} %`}),(0,t.jsx)(`small`,{children:n(`rSalud`)})]})]}),(0,t.jsx)(`span`,{className:`ip-rotulo`,children:n(`bateria`)})]}),p8.map(e=>d(e))]}),(0,t.jsxs)(`div`,{className:`ip-w ip-w3`,children:[(0,t.jsxs)(`span`,{children:[(0,t.jsx)(`small`,{children:n(`enTienda`)}),(0,t.jsx)(`b`,{"data-letra":o===null||void 0,children:o??e.sinPrecio}),(0,t.jsx)(`em`,{children:n(r.newBattery?`original`:`soloOriginal`)})]}),(0,t.jsxs)(`a`,{href:c,"data-note":r.id,target:`_blank`,rel:`noopener`,children:[(0,t.jsx)(ve,{"aria-hidden":!0}),n(`interesa`)]})]}),(0,t.jsx)(`div`,{className:`ip-muelle`,"data-n":i.lentes.length,children:m8.map(e=>d(e,!1))})]})});function g8({app:n,fuera:r}){let{e:i,m:a}=_6(),o=(0,e.useRef)(null),s=(0,e.useRef)({x:0,y:0,s:.2}),c=Eb[n],l=(0,e.useRef)(i.desde??n);return(0,e.useLayoutEffect)(()=>{let e=o.current?.closest(`.ip`)?.querySelector(`[data-id="${l.current}"] .ip-icono, [data-id="${l.current}"] .ip-w`);if(!e||!o.current)return;let t=S6(e);s.current={x:t.x+t.w/2-a.pt[0]/2,y:t.y+t.h/2-a.pt[1]/2,s:t.w/a.pt[0]};let n=o.current.style;n.setProperty(`--x`,s.current.x+`px`),n.setProperty(`--y`,s.current.y+`px`),n.setProperty(`--s`,String(s.current.s)),n.setProperty(`--r`,`${.23/s.current.s*t.w/t.w*t.w*(t.h/t.w)}px`)},[a]),(0,e.useEffect)(()=>{r||o.current?.querySelector(`.ip-rueda, button`)?.focus({preventScroll:!0})},[r]),(0,t.jsx)(`div`,{ref:o,className:`ip-ventana`,"data-fuera":r||void 0,inert:r||void 0,children:(0,t.jsx)(c,{})})}function _8(){let n=_6(),{e:r,set:i,t:a}=n,o=()=>i({centro:!1}),s=(0,e.useRef)(null),c=c8(()=>{},(e,t)=>{!t&&e<-30&&o()});(0,e.useEffect)(()=>{s.current?.querySelector(`button`)?.focus({preventScroll:!0})},[]);let l=({on:e,k:n,c:r,go:i,children:a})=>(0,t.jsx)(`button`,{type:`button`,"aria-pressed":e,"aria-label":n,title:n,style:e&&r?{background:r,color:`#fff`}:void 0,onClick:i,children:a});return(0,t.jsxs)(`div`,{ref:s,className:`ip-centro-control`,role:`dialog`,"aria-label":a(`centro`),onClick:e=>{e.target===e.currentTarget&&o()},...c,children:[(0,t.jsxs)(`header`,{children:[(0,t.jsx)(`button`,{type:`button`,"aria-label":a(`cerrarCentro`),onClick:o,children:(0,t.jsx)(Tt,{"aria-hidden":!0})}),(0,t.jsx)(`button`,{type:`button`,"aria-label":a(`apagar`),onClick:()=>i({apagando:!0,centro:!1}),children:(0,t.jsx)(we,{"aria-hidden":!0})})]}),(0,t.jsxs)(`div`,{className:`ip-cc`,children:[(0,t.jsxs)(`div`,{className:`ip-cc4`,children:[(0,t.jsx)(l,{on:r.avion,k:a(`avion`),c:`#ff9500`,go:()=>i({avion:!r.avion}),children:(0,t.jsx)(V,{fill:`currentColor`})}),(0,t.jsx)(l,{on:r.wifi&&!r.avion,k:`Wi-Fi`,c:`#0a84ff`,go:()=>i({wifi:!(r.wifi&&!r.avion),avion:!1}),children:(0,t.jsx)(Ct,{})}),(0,t.jsx)(l,{on:r.bt,k:`Bluetooth`,c:`#0a84ff`,go:()=>i({bt:!r.bt}),children:(0,t.jsx)(k,{})}),(0,t.jsx)(l,{on:r.silencio,k:a(`silencio`),c:`#ff3b30`,go:()=>{i({silencio:!r.silencio}),n.avisa(r.silencio?`sonido`:`silencio`)},children:r.silencio?(0,t.jsx)(T,{}):(0,t.jsx)(D,{})})]}),(0,t.jsx)(tb,{alta:!0,v:r.brillo,pon:e=>i({brillo:e}),nombre:a(`brillo`),icono:(0,t.jsx)(pt,{"aria-hidden":!0})}),(0,t.jsx)(tb,{alta:!0,v:r.volumen,pon:e=>i({volumen:e}),nombre:a(`volumen`),icono:(0,t.jsx)(xt,{"aria-hidden":!0})}),(0,t.jsx)(l,{on:r.linterna,k:a(`linterna`),c:`#ffffff33`,go:()=>{i({linterna:!r.linterna}),r.linterna||n.avisa(`linterna`)},children:(0,t.jsx)(L,{fill:`currentColor`})}),(0,t.jsx)(l,{on:r.oscuro,k:a(`modoOscuro`),c:`#ffffff33`,go:()=>i({oscuro:!r.oscuro}),children:(0,t.jsx)(z,{fill:`currentColor`})}),(0,t.jsx)(l,{k:a(`crono`),go:()=>{o(),n.abre(`reloj`)},children:(0,t.jsx)(ht,{})}),(0,t.jsx)(l,{k:a(`camara`),go:()=>{o(),n.abre(`camara`)},children:(0,t.jsx)(j,{})})]})]})}function v8(){let{e:n}=_6(),[r,i]=(0,e.useState)(!1);return(0,e.useEffect)(()=>{if(!n.vol)return;i(!0);let e=setTimeout(()=>i(!1),1300);return()=>clearTimeout(e)},[n.vol]),(0,t.jsx)(`div`,{className:`ip-vol`,"data-ver":r||void 0,style:{"--v":n.volumen},"aria-hidden":!0,children:(0,t.jsx)(xt,{})})}function y8(){let{set:n,t:r,dir:i}=_6(),a=(0,e.useRef)(null),[o,s]=(0,e.useState)(0),c=i===`rtl`?-1:1,l=()=>n({fase:`apagado`,app:null,apagando:!1,centro:!1,linterna:!1,carga:!1});return(0,t.jsxs)(`div`,{className:`ip-apagar`,children:[(0,t.jsxs)(`div`,{className:`ip-riel`,style:{"--d":`${o*c}px`,"--q":1-o/226},children:[(0,t.jsx)(`span`,{children:r(`deslizaApagar`)}),(0,t.jsx)(`button`,{type:`button`,"aria-label":r(`apagar`),onClick:e=>{e.detail||l()},onPointerDown:e=>{a.current={x:e.clientX};try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}},onPointerMove:e=>{a.current&&s(Math.max(0,Math.min(226,(e.clientX-a.current.x)*c/C6(e.currentTarget))))},onPointerUp:()=>{a.current=null,o>185.32?l():s(0)},onPointerCancel:()=>{a.current=null,s(0)},children:(0,t.jsx)(we,{"aria-hidden":!0})})]}),(0,t.jsxs)(`button`,{type:`button`,className:`ip-cancela`,onClick:()=>n({apagando:!1}),children:[(0,t.jsx)(Tt,{"aria-hidden":!0}),(0,t.jsx)(`span`,{children:r(`cancelar`)})]})]})}function b8(){let{e:t,set:n}=_6();return(0,e.useEffect)(()=>{if(!t.aviso)return;let e=t.aviso.n,r=setTimeout(()=>n(t=>t.aviso?.n===e?{aviso:null}:{}),t.aviso.q===`mirando`?1600:1900);return()=>clearTimeout(r)},[t.aviso,n]),t.aviso?.q}var x8=({q:e})=>{let{t:n}=_6();return e===`mirando`?(0,t.jsx)(tt,{className:`ip-gira`}):e===`cara`?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(tt,{}),(0,t.jsx)(N,{className:`ip-verde`})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(`span`,{"data-q":e,children:e===`silencio`?(0,t.jsx)(T,{}):e===`sonido`?(0,t.jsx)(D,{}):e===`linterna`?(0,t.jsx)(L,{}):(0,t.jsx)(nn,{fill:`currentColor`})}),(0,t.jsx)(`b`,{children:n(e===`carga`?`cargando`:e)}),e===`carga`&&(0,t.jsx)(`em`,{children:`MagSafe`})]})};function S8(){let n=_6(),{e:r}=n,i=b8(),a=!!r.crono.desde&&r.app!==`reloj`,o=r.fase!==`apagado`&&r.fase!==`arranca`,[,s]=(0,e.useState)(0);(0,e.useEffect)(()=>{if(!a)return;let e=setInterval(()=>s(e=>e+1),500);return()=>clearInterval(e)},[a]);let c=o?i===`mirando`||i===`cara`?`cara`:i?`suceso`:a?`crono`:`nada`:`nada`;return(0,t.jsxs)(`div`,{className:`ip-isla`,"data-forma":c,role:`status`,children:[(c===`suceso`||c===`cara`)&&(0,t.jsx)(x8,{q:i}),c===`crono`&&(0,t.jsxs)(`button`,{type:`button`,onClick:()=>{r.fase===`abierto`&&n.abre(`reloj`)},children:[(0,t.jsx)(ht,{"aria-hidden":!0}),(0,t.jsx)(`b`,{dir:`ltr`,children:x6(b6(r.crono),!1)})]})]})}function C8(){let{e}=_6(),n=b8(),r=e.fase!==`apagado`&&e.fase!==`arranca`;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(`svg`,{className:`ip-muesca`,viewBox:`0 0 174 33`,"aria-hidden":!0,children:(0,t.jsx)(`path`,{d:`M0 0c4 0 6 2.200 6 6v7c0 12 8 20 20 20h122c12 0 20-8 20-20V6c0-3.800 2-6 6-6z`})}),(0,t.jsx)(`div`,{className:`ip-pastilla`,"data-ver":r&&!!n||void 0,role:`status`,children:r&&n&&(0,t.jsx)(x8,{q:n})})]})}var w8={modulo:{x:2.3,y:2.4,w:37.2,h:38.4,r:11,alto:1.7,mate:.08},lentes:[[12.2,12.6,8.1],[12.2,30.6,8.1],[29.2,21.6,8.1]],flash:[31.4,9.2,2.9],lidar:[31.4,34,2.9],micro:[20.6,21.6,.55]},T8={"18-pro":{w:71.9,h:150,d:8.75,R:12.6,pt:[402,874],radio:62,luz:[66.59,144.78],isla:!0,siempre:!0,uni:!0,canto:{color:`#b3c6da`,brillo:.34},tapa:{color:`#b9cadb`,mate:.42},modulo:{x:4.3,y:4.5,w:63.3,h:40.4,r:11.6,alto:2.1,mate:.34},vidrio:{x:3.5,y:50.3,r:9.6},lentes:[[14.6,14.8,8.5],[14.6,34.4,8.5],[33.1,24.6,8.5]],flash:[58.9,14.4,3.1],lidar:[58.9,34,3.1],micro:[58.9,24,.45],izquierda:[[42,8.6,`accion`],[29.4,10.6,`mas`],[16.2,10.6,`menos`]],derecha:[[24,17.4,`encender`],[-17,16.6,`control`]],puerto:`usb`},"14-pro-max":{w:77.6,h:160.7,d:7.85,R:12.3,pt:[430,932],radio:55,luz:[71.23,154.38],isla:!0,siempre:!0,uni:!1,canto:{color:`#dfe0e3`,brillo:.1},tapa:{color:`#eeeeeb`,mate:.46},...w8,izquierda:[[47.5,5.6,`silencio`],[34.6,10,`mas`],[20.6,10,`menos`],[-2,15.6,`sim`]],derecha:[[32,17.2,`encender`]],puerto:`lightning`},"14-pro":{w:71.5,h:147.5,d:7.85,R:12.3,pt:[393,852],radio:55,luz:[65.1,141.13],isla:!0,siempre:!0,uni:!1,canto:{color:`#6b5d7a`,brillo:.13},tapa:{color:`#5c5069`,mate:.46},...w8,izquierda:[[41.6,5.6,`silencio`],[29.4,10,`mas`],[15.8,10,`menos`],[-6,15.6,`sim`]],derecha:[[26.6,17.2,`encender`]],puerto:`lightning`},14:{w:71.5,h:146.7,d:7.8,R:11.4,pt:[390,844],radio:47.3,luz:[64.6,139.81],isla:!1,siempre:!1,uni:!1,canto:{color:`#e4dac9`,brillo:.36},tapa:{color:`#f3ecdf`,mate:.06},modulo:{x:2.3,y:2.4,w:33.6,h:34.6,r:10.4,alto:1.45,mate:.42},lentes:[[10.9,11.3,7.3],[26.5,27.6,7.3]],flash:[27.6,10.6,2.6],micro:[10.9,28,.55],izquierda:[[41.2,5.6,`silencio`],[29,10,`mas`],[15.4,10,`menos`],[-6,15.6,`sim`]],derecha:[[26.2,17.2,`encender`]],puerto:`lightning`}},E8={"14-pro Oro":{canto:{color:`#ead6ae`,brillo:.13},tapa:{color:`#f2e5ca`,mate:.46}},"14 Azul":{canto:{color:`#93abc9`,brillo:.36},tapa:{color:`#9cb6d4`,mate:.06}},"14 Púrpura":{canto:{color:`#d3c8e2`,brillo:.36},tapa:{color:`#e2d4f0`,mate:.06}}},ex=e=>({...T8[e.text],...E8[`${e.text} ${e.color}`]}),tx={es:{fuera:`Por fuera`,uso:`Encendido`,dentro:`Por dentro`,encender:`Encenderlo`,seguir:`Usarlo`,detras:`Ver por detrás`,delante:`Ver por delante`,gira:`Gíralo con el dedo`,arrastra:`Arrástralo para girarlo`,acercar:`Acercar`,alejar:`Alejar`,vistas:`Cómo verlo`,movil:`{n} en 3D. Gíralo con las flechas del teclado.`,pantallaDe:`Pantalla del {n}`,abrirlo:`Ver las piezas`,cerrarlo:`Montarlo otra vez`,interesa:`Me interesa`,atajos:`Pruébalo`,plano:`Este navegador no puede enseñarlo en 3D, pero el móvil se enciende igual.`,nota:`Recreación de Almantec con las medidas del fabricante. iPhone, iOS, MagSafe y Dynamic Island son marcas de Apple Inc.`,desliza:`Desliza hacia arriba para abrir`,ahora:`ahora`,aviso:`Este {n} busca dueño. Ábrelo y mira todo lo que hace.`,bloquear:`Bloquear`,apagar:`Apagar`,deslizaApagar:`desliza para apagar`,cancelar:`Cancelar`,inicio:`Ir al inicio`,atras:`Atrás`,listo:`Listo`,centro:`Centro de control`,cerrarCentro:`Cerrar el centro de control`,funciones:`Funciones`,piezas:`Piezas`,bateria:`Batería`,fotos:`Fotos`,reloj:`Reloj`,calculadora:`Calculadora`,tienda:`Almantec`,telefono:`Teléfono`,mensajes:`Mensajes`,camara:`Cámara`,ajustes:`Ajustes`,linterna:`Linterna`,avion:`Modo avión`,oscuro:`Oscuro`,claro:`Claro`,modoOscuro:`Modo oscuro`,silencio:`Silencio`,sonido:`Sonido`,brillo:`Brillo`,volumen:`Volumen`,si:`Sí`,no:`No`,consultar:`Consultar`,segunda:`Segunda mano`,original:`Piezas originales y batería nueva`,soloOriginal:`Todas las piezas originales`,enTienda:`Lo tenemos en la tienda`,precio:`Precio`,esteIphone:`Este iPhone`,info:`Información`,pantallaBrillo:`Pantalla y brillo`,faceid:`Face ID`,aspecto:`Aspecto`,rModelo:`Modelo`,rColor:`Color`,rCapacidad:`Capacidad`,rSalud:`Capacidad máxima`,rPantalla:`Pantalla`,rResolucion:`Resolución`,rFrecuencia:`Frecuencia`,rBrillo:`Brillo máximo`,rChip:`Chip`,rCamaras:`Cámaras traseras`,rFrontal:`Cámara frontal`,rZoom:`Zoom óptico`,rPeso:`Peso`,rMedidas:`Medidas`,rMaterial:`Material`,rConector:`Conector`,acero:`Acero inoxidable y cristal`,aluminio:`Aluminio y cristal`,ceramic:`Aluminio y Ceramic Shield`,pulgadas:`{a} pulgadas`,nitsV:`{a} nits`,hasta:`Hasta {a}`,fuente:`Datos del fabricante`,gbNota:`Salió de fábrica con {a}. Los GB de este te los decimos por WhatsApp.`,salud:`Salud de la batería`,saludSi:`Es lo que le queda a esta batería comparada con cuando era nueva.`,saludNo:`Es lo que le queda a una batería comparada con cuando era nueva. La de este iPhone te la decimos por WhatsApp.`,preguntar:`Preguntar por WhatsApp`,carga:`Carga rápida`,cargaB:`Hasta el 50 % en unos {m} minutos con un adaptador de {w} W o más.`,enchufar:`Enchufarlo`,desenchufar:`Desenchufarlo`,cargando:`Cargando`,magsafe:`Carga inalámbrica MagSafe`,magsafeB:`Se pega al cargador con imanes y carga hasta a {a} W.`,verla:`Verla por dentro`,minutos:`{a} min`,hz:`120 Hz`,hzB:`La imagen cambia hasta 120 veces por segundo, el doble que en una pantalla de 60. Aquí lo ves a cámara lenta.`,oled:`Pantalla OLED`,oledB:`Cada punto se apaga solo, así que el negro es negro de verdad.`,siempre:`Siempre activa`,siempreB:`Bloquéalo y mira: la hora se queda encendida.`,nitsB:`Hasta {a} nits de brillo, y {b} al aire libre.`,nitsC:`Hasta {a} nits de brillo.`,ultra:`Ultra gran angular`,main:`Principal`,tele:`Teleobjetivo`,selfi:`Frontal`,camaraB:`Abre la cámara y acércate al castillo.`,abrirCamara:`Abrir la cámara`,hacerFoto:`Hacer una foto`,foto:`FOTO`,flash:`Flash`,zoom:`Zoom`,papel:`Almansa, hecha de papel`,digital:`zoom digital`,ultima:`Ver la última foto`,borrar:`Borrar`,suFoto:`Foto de la tienda`,tuFoto:`Tu foto`,faceB:`Miras el móvil y se abre. Los sensores están arriba, junto a la cámara frontal.`,probar:`Probar`,mirando:`Mirando…`,reconocido:`Reconocido`,isla:`Dynamic Island`,islaB:`La isla negra de arriba te cuenta lo que pasa: la carga, el cronómetro o el silencio.`,chipT:`Chip {a}`,chipB:`CPU de {c} núcleos y GPU de {g}. Es el cerebro del móvil.`,camT:`Cámara de {a} MP`,camB:`Con zoom óptico x{a}. Acércate al castillo de Almansa y lee su bandera.`,camB2:`Con ultra gran angular para que quepan todos. Haz una foto al castillo de Almansa.`,accion:`Modo Acción`,accionB:`Grabas corriendo y el vídeo sale sin temblores.`,boton:`Botón Acción`,botonB:`Está a la izquierda, encima del volumen. Aquí pone el móvil en silencio; tú eliges lo que hace.`,control:`Control de Cámara`,controlB:`Está a la derecha, abajo. Lo pulsas y se abre la cámara.`,linternaB:`Enciéndela y dale la vuelta al móvil.`,faceF:`Miras el móvil y se abre, sin tocar nada.`,cargaF:`Del 0 al 50 % en unos {m} minutos.`,verTodo:`Todos sus datos`,crono:`Cronómetro`,hora:`Hora`,iniciar:`Iniciar`,parar:`Parar`,vuelta:`Vuelta`,ceroCrono:`Restablecer`,cronoB:`Ponlo en marcha y sal al inicio: sigue contando en la isla.`,llamar:`Llamar`,escribir:`Escribir por WhatsApp`,tiendaB:`Móviles nuevos, de segunda mano y reparaciones. Almansa.`,nuevos:`Móviles nuevos`,usados:`Segunda mano`,arreglos:`Reparaciones`,accesorios:`Accesorios`,irA:`Se cierra el móvil y vuelves a la tienda.`,hola:`¡Hola! Aquí Almantec. ¿Qué quieres saber de este {n}?`,auto:`Respuestas automáticas`,q1:`¿Cuánto cuesta?`,q2:`¿Cómo está la batería?`,q3:`¿Cuántos GB tiene?`,q4:`¿Es todo original?`,q5:`¿Me mandáis fotos?`,a1:`Cuesta {a}.`,a2:`Está al {a} de su capacidad máxima.`,a2n:`Es nueva: está al {a}.`,a3:`Tiene {a}.`,a4:`Sí, todas las piezas son originales. Y la batería es nueva.`,a4s:`Sí, todas las piezas son originales.`,a5:`Claro. Te las mandamos por WhatsApp.`,q6:`¿Qué viene incluido?`,a6:`Protector de pantalla, funda, auriculares, un cambio de batería gratis cuando tú decidas y 1 año de garantía.`,aNo:`Te lo decimos ahora mismo por WhatsApp.`,seguirWa:`Seguir por WhatsApp`,tocaPieza:`Toca una pieza`,anterior:`Pieza anterior`,siguiente:`Pieza siguiente`,dentroB:`Todas las piezas, en su sitio. Toca una para saber qué hace.`,arreglamos:`Si algún día se rompe, la cambiamos en la tienda.`,pPantalla:`Pantalla`,bPantalla:`OLED de {p} pulgadas y {x} por {y} puntos, hasta {z} Hz.`,pFrontal:`Cámara frontal y Face ID`,bFrontal:`{a} MP para tus selfis y, al lado, los sensores que te reconocen la cara.`,pBateria:`Batería`,bBateria:`Se carga hasta el 50 % en unos {m} minutos. Su capacidad máxima ahora: {s}.`,bBateriaNo:`Se carga hasta el 50 % en unos {m} minutos. Cómo está la de este iPhone te lo decimos por WhatsApp.`,pPlaca:`Placa y chip {a}`,bPlaca:`El cerebro: CPU de {c} núcleos, GPU de {g} y toda la memoria.`,pCamaras:`Cámaras traseras`,bCamaras:`{a}. Cada una ve la calle a una distancia distinta.`,pHaptico:`Taptic Engine`,bHaptico:`El motorcito que te da un toque en el dedo cuando pulsas algo.`,pAltavoz:`Altavoz`,bAltavoz:`El de abajo. Junto con el de las llamadas, suena en estéreo.`,pConector:`Conector {a}`,bConector:`Por aquí entra el cable para cargarlo y pasar tus cosas.`,pIman:`Aro MagSafe`,bIman:`Los imanes colocan el cargador en su sitio. Carga sin cable hasta a {a} W.`,pChasis:`Chasis`,bChasis:`{m}. {d} y {p}.`,pTrasera:`Cristal trasero`,bTrasera:`Sale por su cuenta, sin desmontar el resto del móvil.`,bTraseraC:`De Ceramic Shield. Sale por su cuenta, sin desmontar el resto del móvil.`},en:{fuera:`Outside`,uso:`Turned on`,dentro:`Inside`,encender:`Turn it on`,seguir:`Use it`,detras:`See the back`,delante:`See the front`,gira:`Turn it with your finger`,arrastra:`Drag to turn it`,acercar:`Zoom in`,alejar:`Zoom out`,vistas:`How to look at it`,movil:`{n} in 3D. Turn it with the arrow keys.`,pantallaDe:`Screen of the {n}`,abrirlo:`See the parts`,cerrarlo:`Put it back together`,interesa:`I’m interested`,atajos:`Try it`,plano:`This browser cannot show it in 3D, but the phone turns on all the same.`,nota:`A recreation by Almantec with the maker’s measurements. iPhone, iOS, MagSafe and Dynamic Island are trademarks of Apple Inc.`,desliza:`Swipe up to open`,ahora:`now`,aviso:`This {n} is looking for an owner. Open it and see all it can do.`,bloquear:`Lock`,apagar:`Turn off`,deslizaApagar:`slide to power off`,cancelar:`Cancel`,inicio:`Go to the home screen`,atras:`Back`,listo:`Done`,centro:`Control Centre`,cerrarCentro:`Close Control Centre`,funciones:`Features`,piezas:`Parts`,bateria:`Battery`,fotos:`Photos`,reloj:`Clock`,calculadora:`Calculator`,tienda:`Almantec`,telefono:`Phone`,mensajes:`Messages`,camara:`Camera`,ajustes:`Settings`,linterna:`Torch`,avion:`Airplane Mode`,oscuro:`Dark`,claro:`Light`,modoOscuro:`Dark Mode`,silencio:`Silent`,sonido:`Ring`,brillo:`Brightness`,volumen:`Volume`,si:`On`,no:`Off`,consultar:`Ask us`,segunda:`Second-hand`,original:`Original parts and a new battery`,soloOriginal:`All original parts`,enTienda:`We have it in the shop`,precio:`Price`,esteIphone:`This iPhone`,info:`About`,pantallaBrillo:`Display & Brightness`,faceid:`Face ID`,aspecto:`Appearance`,rModelo:`Model`,rColor:`Colour`,rCapacidad:`Storage`,rSalud:`Maximum capacity`,rPantalla:`Display`,rResolucion:`Resolution`,rFrecuencia:`Refresh rate`,rBrillo:`Peak brightness`,rChip:`Chip`,rCamaras:`Rear cameras`,rFrontal:`Front camera`,rZoom:`Optical zoom`,rPeso:`Weight`,rMedidas:`Size`,rMaterial:`Material`,rConector:`Connector`,acero:`Stainless steel and glass`,aluminio:`Aluminium and glass`,ceramic:`Aluminium and Ceramic Shield`,pulgadas:`{a} inches`,nitsV:`{a} nits`,hasta:`Up to {a}`,fuente:`The maker’s data`,gbNota:`It was made with {a}. We tell you the storage of this one on WhatsApp.`,salud:`Battery Health`,saludSi:`What this battery still holds compared with when it was new.`,saludNo:`What a battery still holds compared with when it was new. We tell you this iPhone’s on WhatsApp.`,preguntar:`Ask on WhatsApp`,carga:`Fast charging`,cargaB:`Up to 50% in around {m} minutes with a {w} W adapter or higher.`,enchufar:`Plug it in`,desenchufar:`Unplug it`,cargando:`Charging`,magsafe:`MagSafe wireless charging`,magsafeB:`Magnets hold it to the charger, at up to {a} W.`,verla:`See it inside`,minutos:`{a} min`,hz:`120 Hz`,hzB:`The picture changes up to 120 times a second, twice as often as on a 60 Hz display. Here it is in slow motion.`,oled:`OLED display`,oledB:`Every dot switches off by itself, so black is truly black.`,siempre:`Always-On`,siempreB:`Lock it and look: the time stays on.`,nitsB:`Up to {a} nits of brightness, and {b} outdoors.`,nitsC:`Up to {a} nits of brightness.`,ultra:`Ultra Wide`,main:`Main`,tele:`Telephoto`,selfi:`Front`,camaraB:`Open the camera and zoom in on the castle.`,abrirCamara:`Open the camera`,hacerFoto:`Take a photo`,foto:`PHOTO`,flash:`Flash`,zoom:`Zoom`,papel:`Almansa, made of paper`,digital:`digital zoom`,ultima:`See the last photo`,borrar:`Delete`,suFoto:`Photo from the shop`,tuFoto:`Your photo`,faceB:`You look at the phone and it opens. The sensors are at the top, next to the front camera.`,probar:`Try it`,mirando:`Looking…`,reconocido:`Recognised`,isla:`Dynamic Island`,islaB:`The black island at the top tells you what is going on: charging, the stopwatch or silent mode.`,chipT:`{a} chip`,chipB:`{c}-core CPU and {g}-core GPU. It is the brain of the phone.`,camT:`{a} MP camera`,camB:`With {a}x optical zoom. Zoom in on Almansa’s castle and read its flag.`,camB2:`With an ultra wide lens so that everybody fits in. Take a photo of Almansa’s castle.`,accion:`Action mode`,accionB:`Film while you run and the video comes out steady.`,boton:`Action button`,botonB:`It is on the left, above the volume. Here it silences the phone; you choose what it does.`,control:`Camera Control`,controlB:`It is on the right, lower down. Press it and the camera opens.`,linternaB:`Turn it on and turn the phone round.`,faceF:`You look at the phone and it opens, without touching anything.`,cargaF:`From 0 to 50% in around {m} minutes.`,verTodo:`All its data`,crono:`Stopwatch`,hora:`Time`,iniciar:`Start`,parar:`Stop`,vuelta:`Lap`,ceroCrono:`Reset`,cronoB:`Start it and go to the home screen: it keeps counting in the island.`,llamar:`Call`,escribir:`Write on WhatsApp`,tiendaB:`New phones, second-hand phones and repairs. Almansa.`,nuevos:`New phones`,usados:`Second-hand`,arreglos:`Repairs`,accesorios:`Accessories`,irA:`This closes the phone and takes you back to the shop.`,hola:`Hello! This is Almantec. What would you like to know about this {n}?`,auto:`Automatic replies`,q1:`How much is it?`,q2:`How is the battery?`,q3:`How many GB does it have?`,q4:`Is it all original?`,q5:`Can you send me photos?`,a1:`It costs {a}.`,a2:`It is at {a} of its maximum capacity.`,a2n:`It is new: it is at {a}.`,a3:`It has {a}.`,a4:`Yes, every part is original. And the battery is new.`,a4s:`Yes, every part is original.`,a5:`Of course. We send them on WhatsApp.`,q6:`What is included?`,a6:`A screen protector, a case, earphones, one free battery replacement whenever you decide and a 1-year guarantee.`,aNo:`We tell you right away on WhatsApp.`,seguirWa:`Carry on in WhatsApp`,tocaPieza:`Tap a part`,anterior:`Previous part`,siguiente:`Next part`,dentroB:`Every part, in its place. Tap one to find out what it does.`,arreglamos:`If it ever breaks, we replace it at the shop.`,pPantalla:`Display`,bPantalla:`{p}-inch OLED, {x} by {y} pixels, up to {z} Hz.`,pFrontal:`Front camera and Face ID`,bFrontal:`{a} MP for your selfies and, beside it, the sensors that recognise your face.`,pBateria:`Battery`,bBateria:`Charges up to 50% in around {m} minutes. Its maximum capacity now: {s}.`,bBateriaNo:`Charges up to 50% in around {m} minutes. We tell you how this iPhone’s is on WhatsApp.`,pPlaca:`Board and {a} chip`,bPlaca:`The brain: {c}-core CPU, {g}-core GPU and all the memory.`,pCamaras:`Rear cameras`,bCamaras:`{a}. Each one sees the street from a different distance.`,pHaptico:`Taptic Engine`,bHaptico:`The little motor that taps your finger when you press something.`,pAltavoz:`Speaker`,bAltavoz:`The one at the bottom. Together with the earpiece, it plays in stereo.`,pConector:`{a} connector`,bConector:`This is where the cable goes, to charge it and move your things.`,pIman:`MagSafe ring`,bIman:`Its magnets put the charger in the right place. Wireless charging at up to {a} W.`,pChasis:`Body`,bChasis:`{m}. {d} and {p}.`,pTrasera:`Back glass`,bTrasera:`It comes off on its own, without taking the rest of the phone apart.`,bTraseraC:`Made of Ceramic Shield. It comes off on its own, without taking the rest of the phone apart.`},fr:{fuera:`Extérieur`,uso:`Allumé`,dentro:`Intérieur`,encender:`L’allumer`,seguir:`L’utiliser`,detras:`Voir l’arrière`,delante:`Voir l’avant`,gira:`Tournez-le du doigt`,arrastra:`Faites glisser pour le tourner`,acercar:`Zoomer`,alejar:`Dézoomer`,vistas:`Façons de le voir`,movil:`{n} en 3D. Tournez-le avec les flèches du clavier.`,pantallaDe:`Écran de l’{n}`,abrirlo:`Voir les pièces`,cerrarlo:`Le remonter`,interesa:`Il m’intéresse`,atajos:`À essayer`,plano:`Ce navigateur ne peut pas l’afficher en 3D, mais le téléphone s’allume quand même.`,nota:`Reproduction réalisée par Almantec d’après les mesures du fabricant. iPhone, iOS, MagSafe et Dynamic Island sont des marques d’Apple Inc.`,desliza:`Balayez vers le haut pour ouvrir`,ahora:`maintenant`,aviso:`Cet {n} cherche son propriétaire. Ouvrez-le et voyez tout ce qu’il sait faire.`,bloquear:`Verrouiller`,apagar:`Éteindre`,deslizaApagar:`glisser pour éteindre`,cancelar:`Annuler`,inicio:`Aller à l’écran d’accueil`,atras:`Retour`,listo:`OK`,centro:`Centre de contrôle`,cerrarCentro:`Fermer le centre de contrôle`,funciones:`Fonctions`,piezas:`Pièces`,bateria:`Batterie`,fotos:`Photos`,reloj:`Horloge`,calculadora:`Calculette`,tienda:`Almantec`,telefono:`Téléphone`,mensajes:`Messages`,camara:`Appareil`,ajustes:`Réglages`,linterna:`Lampe`,avion:`Mode Avion`,oscuro:`Sombre`,claro:`Clair`,modoOscuro:`Mode sombre`,silencio:`Silencieux`,sonido:`Sonnerie`,brillo:`Luminosité`,volumen:`Volume`,si:`Oui`,no:`Non`,consultar:`À demander`,segunda:`D’occasion`,original:`Pièces d’origine et batterie neuve`,soloOriginal:`Toutes les pièces d’origine`,enTienda:`Il est dans notre boutique`,precio:`Prix`,esteIphone:`Cet iPhone`,info:`Informations`,pantallaBrillo:`Luminosité et affichage`,faceid:`Face ID`,aspecto:`Apparence`,rModelo:`Modèle`,rColor:`Couleur`,rCapacidad:`Stockage`,rSalud:`Capacité maximale`,rPantalla:`Écran`,rResolucion:`Résolution`,rFrecuencia:`Fréquence`,rBrillo:`Luminosité maximale`,rChip:`Puce`,rCamaras:`Appareils photo arrière`,rFrontal:`Appareil photo avant`,rZoom:`Zoom optique`,rPeso:`Poids`,rMedidas:`Dimensions`,rMaterial:`Matériau`,rConector:`Connecteur`,acero:`Acier inoxydable et verre`,aluminio:`Aluminium et verre`,ceramic:`Aluminium et Ceramic Shield`,pulgadas:`{a} pouces`,nitsV:`{a} nits`,hasta:`Jusqu’à {a}`,fuente:`Données du fabricant`,gbNota:`Il est sorti d’usine avec {a}. Nous vous indiquons le stockage de celui-ci sur WhatsApp.`,salud:`État de la batterie`,saludSi:`Ce que cette batterie garde par rapport à son état neuf.`,saludNo:`Ce qu’une batterie garde par rapport à son état neuf. Nous vous indiquons celle de cet iPhone sur WhatsApp.`,preguntar:`Demander sur WhatsApp`,carga:`Charge rapide`,cargaB:`Jusqu’à 50 % en {m} minutes environ avec un adaptateur de {w} W ou plus.`,enchufar:`Le brancher`,desenchufar:`Le débrancher`,cargando:`En charge`,magsafe:`Recharge sans fil MagSafe`,magsafeB:`Des aimants le tiennent au chargeur, jusqu’à {a} W.`,verla:`La voir de l’intérieur`,minutos:`{a} min`,hz:`120 Hz`,hzB:`L’image change jusqu’à 120 fois par seconde, deux fois plus que sur un écran à 60 Hz. Ici, vous le voyez au ralenti.`,oled:`Écran OLED`,oledB:`Chaque point s’éteint tout seul : le noir est vraiment noir.`,siempre:`Toujours activé`,siempreB:`Verrouillez-le et regardez : l’heure reste allumée.`,nitsB:`Jusqu’à {a} nits de luminosité, et {b} en extérieur.`,nitsC:`Jusqu’à {a} nits de luminosité.`,ultra:`Ultra grand-angle`,main:`Principal`,tele:`Téléobjectif`,selfi:`Avant`,camaraB:`Ouvrez l’appareil photo et zoomez sur le château.`,abrirCamara:`Ouvrir l’appareil photo`,hacerFoto:`Prendre une photo`,foto:`PHOTO`,flash:`Flash`,zoom:`Zoom`,papel:`Almansa, en papier`,digital:`zoom numérique`,ultima:`Voir la dernière photo`,borrar:`Effacer`,suFoto:`Photo de la boutique`,tuFoto:`Votre photo`,faceB:`Vous regardez le téléphone et il s’ouvre. Les capteurs sont en haut, à côté de l’appareil photo avant.`,probar:`Essayer`,mirando:`Lecture…`,reconocido:`Reconnu`,isla:`Dynamic Island`,islaB:`L’îlot noir du haut vous dit ce qui se passe : la charge, le chronomètre ou le mode silencieux.`,chipT:`Puce {a}`,chipB:`CPU à {c} cœurs et GPU à {g} cœurs. C’est le cerveau du téléphone.`,camT:`Appareil photo de {a} Mpx`,camB:`Avec zoom optique {a}x. Zoomez sur le château d’Almansa et lisez son drapeau.`,camB2:`Avec un ultra grand-angle pour que tout le monde tienne. Photographiez le château d’Almansa.`,accion:`Mode Action`,accionB:`Filmez en courant : la vidéo reste stable.`,boton:`Bouton Action`,botonB:`Il est à gauche, au-dessus du volume. Ici, il met le téléphone en silencieux ; c’est vous qui choisissez.`,control:`Commande de l’appareil photo`,controlB:`Elle est à droite, en bas. Une pression et l’appareil photo s’ouvre.`,linternaB:`Allumez-la et retournez le téléphone.`,faceF:`Vous regardez le téléphone et il s’ouvre, sans rien toucher.`,cargaF:`De 0 à 50 % en {m} minutes environ.`,verTodo:`Toutes ses données`,crono:`Chronomètre`,hora:`Heure`,iniciar:`Démarrer`,parar:`Arrêter`,vuelta:`Tour`,ceroCrono:`Effacer`,cronoB:`Lancez-le et revenez à l’accueil : il continue dans l’îlot.`,llamar:`Appeler`,escribir:`Écrire sur WhatsApp`,tiendaB:`Téléphones neufs, d’occasion et réparations. Almansa.`,nuevos:`Téléphones neufs`,usados:`Occasion`,arreglos:`Réparations`,accesorios:`Accessoires`,irA:`Le téléphone se ferme et vous revenez à la boutique.`,hola:`Bonjour ! Ici Almantec. Que voulez-vous savoir sur cet {n} ?`,auto:`Réponses automatiques`,q1:`Combien coûte-t-il ?`,q2:`Comment est la batterie ?`,q3:`Combien de Go a-t-il ?`,q4:`Est-il entièrement d’origine ?`,q5:`Pouvez-vous m’envoyer des photos ?`,a1:`Il coûte {a}.`,a2:`Elle est à {a} de sa capacité maximale.`,a2n:`Elle est neuve : elle est à {a}.`,a3:`Il a {a}.`,a4:`Oui, toutes les pièces sont d’origine. Et la batterie est neuve.`,a4s:`Oui, toutes les pièces sont d’origine.`,a5:`Bien sûr. Nous vous les envoyons sur WhatsApp.`,q6:`Qu’est-ce qui est compris ?`,a6:`Protection d’écran, coque, écouteurs, un remplacement de batterie gratuit quand vous voulez et 1 an de garantie.`,aNo:`Nous vous le disons tout de suite sur WhatsApp.`,seguirWa:`Continuer sur WhatsApp`,tocaPieza:`Touchez une pièce`,anterior:`Pièce précédente`,siguiente:`Pièce suivante`,dentroB:`Toutes les pièces, à leur place. Touchez-en une pour savoir à quoi elle sert.`,arreglamos:`Si un jour elle casse, nous la remplaçons en boutique.`,pPantalla:`Écran`,bPantalla:`OLED de {p} pouces, {x} sur {y} pixels, jusqu’à {z} Hz.`,pFrontal:`Appareil photo avant et Face ID`,bFrontal:`{a} Mpx pour vos selfies et, à côté, les capteurs qui reconnaissent votre visage.`,pBateria:`Batterie`,bBateria:`Se charge jusqu’à 50 % en {m} minutes environ. Sa capacité maximale actuelle : {s}.`,bBateriaNo:`Se charge jusqu’à 50 % en {m} minutes environ. Nous vous indiquons l’état de celle de cet iPhone sur WhatsApp.`,pPlaca:`Carte mère et puce {a}`,bPlaca:`Le cerveau : CPU à {c} cœurs, GPU à {g} cœurs et toute la mémoire.`,pCamaras:`Appareils photo arrière`,bCamaras:`{a}. Chacun voit la rue à une distance différente.`,pHaptico:`Taptic Engine`,bHaptico:`Le petit moteur qui vous tapote le doigt quand vous appuyez.`,pAltavoz:`Haut-parleur`,bAltavoz:`Celui du bas. Avec l’écouteur, il joue en stéréo.`,pConector:`Connecteur {a}`,bConector:`C’est là que se branche le câble, pour charger et transférer vos données.`,pIman:`Anneau MagSafe`,bIman:`Ses aimants placent le chargeur au bon endroit. Recharge sans fil jusqu’à {a} W.`,pChasis:`Châssis`,bChasis:`{m}. {d} et {p}.`,pTrasera:`Verre arrière`,bTrasera:`Il s’enlève tout seul, sans démonter le reste du téléphone.`,bTraseraC:`En Ceramic Shield. Il s’enlève tout seul, sans démonter le reste du téléphone.`},it:{fuera:`Fuori`,uso:`Acceso`,dentro:`Dentro`,encender:`Accendilo`,seguir:`Usalo`,detras:`Vedi il retro`,delante:`Vedi il davanti`,gira:`Giralo con il dito`,arrastra:`Trascinalo per girarlo`,acercar:`Ingrandisci`,alejar:`Riduci`,vistas:`Come guardarlo`,movil:`{n} in 3D. Giralo con le frecce della tastiera.`,pantallaDe:`Schermo dell’{n}`,abrirlo:`Vedi i pezzi`,cerrarlo:`Rimontalo`,interesa:`Mi interessa`,atajos:`Provalo`,plano:`Questo browser non può mostrarlo in 3D, ma il telefono si accende lo stesso.`,nota:`Ricostruzione di Almantec con le misure del produttore. iPhone, iOS, MagSafe e Dynamic Island sono marchi di Apple Inc.`,desliza:`Scorri verso l’alto per aprire`,ahora:`adesso`,aviso:`Questo {n} cerca un proprietario. Aprilo e guarda tutto quello che sa fare.`,bloquear:`Blocca`,apagar:`Spegni`,deslizaApagar:`scorri per spegnere`,cancelar:`Annulla`,inicio:`Vai alla schermata Home`,atras:`Indietro`,listo:`Fine`,centro:`Centro di Controllo`,cerrarCentro:`Chiudi il Centro di Controllo`,funciones:`Funzioni`,piezas:`Pezzi`,bateria:`Batteria`,fotos:`Foto`,reloj:`Orologio`,calculadora:`Calcolatrice`,tienda:`Almantec`,telefono:`Telefono`,mensajes:`Messaggi`,camara:`Fotocamera`,ajustes:`Impostazioni`,linterna:`Torcia`,avion:`Uso in aereo`,oscuro:`Scuro`,claro:`Chiaro`,modoOscuro:`Modalità scura`,silencio:`Silenzioso`,sonido:`Suoneria`,brillo:`Luminosità`,volumen:`Volume`,si:`Sì`,no:`No`,consultar:`Da chiedere`,segunda:`Usato`,original:`Pezzi originali e batteria nuova`,soloOriginal:`Tutti i pezzi originali`,enTienda:`Ce l’abbiamo in negozio`,precio:`Prezzo`,esteIphone:`Questo iPhone`,info:`Info`,pantallaBrillo:`Schermo e luminosità`,faceid:`Face ID`,aspecto:`Aspetto`,rModelo:`Modello`,rColor:`Colore`,rCapacidad:`Memoria`,rSalud:`Capacità massima`,rPantalla:`Schermo`,rResolucion:`Risoluzione`,rFrecuencia:`Frequenza`,rBrillo:`Luminosità massima`,rChip:`Chip`,rCamaras:`Fotocamere posteriori`,rFrontal:`Fotocamera frontale`,rZoom:`Zoom ottico`,rPeso:`Peso`,rMedidas:`Dimensioni`,rMaterial:`Materiale`,rConector:`Connettore`,acero:`Acciaio inossidabile e vetro`,aluminio:`Alluminio e vetro`,ceramic:`Alluminio e Ceramic Shield`,pulgadas:`{a} pollici`,nitsV:`{a} nit`,hasta:`Fino a {a}`,fuente:`Dati del produttore`,gbNota:`È uscito di fabbrica con {a}. La memoria di questo te la diciamo su WhatsApp.`,salud:`Stato batteria`,saludSi:`Quello che resta a questa batteria rispetto a quando era nuova.`,saludNo:`Quello che resta a una batteria rispetto a quando era nuova. Quella di questo iPhone te la diciamo su WhatsApp.`,preguntar:`Chiedi su WhatsApp`,carga:`Ricarica rapida`,cargaB:`Fino al 50% in circa {m} minuti con un alimentatore da {w} W o superiore.`,enchufar:`Collegalo`,desenchufar:`Scollegalo`,cargando:`In carica`,magsafe:`Ricarica wireless MagSafe`,magsafeB:`I magneti lo tengono sul caricatore, fino a {a} W.`,verla:`Guardala da dentro`,minutos:`{a} min`,hz:`120 Hz`,hzB:`L’immagine cambia fino a 120 volte al secondo, il doppio di uno schermo a 60 Hz. Qui lo vedi al rallentatore.`,oled:`Schermo OLED`,oledB:`Ogni punto si spegne da solo, così il nero è davvero nero.`,siempre:`Always-On`,siempreB:`Bloccalo e guarda: l’ora resta accesa.`,nitsB:`Fino a {a} nit di luminosità, e {b} all’aperto.`,nitsC:`Fino a {a} nit di luminosità.`,ultra:`Ultra-grandangolo`,main:`Principale`,tele:`Teleobiettivo`,selfi:`Frontale`,camaraB:`Apri la fotocamera e avvicinati al castello.`,abrirCamara:`Apri la fotocamera`,hacerFoto:`Scatta una foto`,foto:`FOTO`,flash:`Flash`,zoom:`Zoom`,papel:`Almansa, fatta di carta`,digital:`zoom digitale`,ultima:`Vedi l’ultima foto`,borrar:`Elimina`,suFoto:`Foto del negozio`,tuFoto:`La tua foto`,faceB:`Guardi il telefono e si apre. I sensori sono in alto, accanto alla fotocamera frontale.`,probar:`Prova`,mirando:`Sto guardando…`,reconocido:`Riconosciuto`,isla:`Dynamic Island`,islaB:`L’isola nera in alto ti dice cosa succede: la ricarica, il cronometro o il silenzioso.`,chipT:`Chip {a}`,chipB:`CPU a {c} core e GPU a {g} core. È il cervello del telefono.`,camT:`Fotocamera da {a} MP`,camB:`Con zoom ottico {a}x. Avvicinati al castello di Almansa e leggi la bandiera.`,camB2:`Con l’ultra-grandangolo ci stanno tutti. Fai una foto al castello di Almansa.`,accion:`Modalità Azione`,accionB:`Riprendi correndo e il video resta stabile.`,boton:`Tasto Azione`,botonB:`È a sinistra, sopra il volume. Qui mette il telefono in silenzioso; cosa fa lo scegli tu.`,control:`Controllo fotocamera`,controlB:`È a destra, in basso. Lo premi e si apre la fotocamera.`,linternaB:`Accendila e gira il telefono.`,faceF:`Guardi il telefono e si apre, senza toccare niente.`,cargaF:`Da 0 al 50% in circa {m} minuti.`,verTodo:`Tutti i suoi dati`,crono:`Cronometro`,hora:`Ora`,iniciar:`Avvia`,parar:`Interrompi`,vuelta:`Giro`,ceroCrono:`Azzera`,cronoB:`Avvialo e torna alla Home: continua a contare nell’isola.`,llamar:`Chiama`,escribir:`Scrivi su WhatsApp`,tiendaB:`Smartphone nuovi, usati e riparazioni. Almansa.`,nuevos:`Smartphone nuovi`,usados:`Usati`,arreglos:`Riparazioni`,accesorios:`Accessori`,irA:`Il telefono si chiude e torni al negozio.`,hola:`Ciao! Qui Almantec. Cosa vuoi sapere di questo {n}?`,auto:`Risposte automatiche`,q1:`Quanto costa?`,q2:`Com’è la batteria?`,q3:`Quanti GB ha?`,q4:`È tutto originale?`,q5:`Mi mandate delle foto?`,a1:`Costa {a}.`,a2:`È al {a} della sua capacità massima.`,a2n:`È nuova: è al {a}.`,a3:`Ha {a}.`,a4:`Sì, tutti i pezzi sono originali. E la batteria è nuova.`,a4s:`Sì, tutti i pezzi sono originali.`,a5:`Certo. Te le mandiamo su WhatsApp.`,q6:`Cosa è incluso?`,a6:`Pellicola protettiva, cover, auricolari, un cambio di batteria gratis quando decidi tu e 1 anno di garanzia.`,aNo:`Te lo diciamo subito su WhatsApp.`,seguirWa:`Continua su WhatsApp`,tocaPieza:`Tocca un pezzo`,anterior:`Pezzo precedente`,siguiente:`Pezzo successivo`,dentroB:`Tutti i pezzi, al loro posto. Toccane uno per sapere cosa fa.`,arreglamos:`Se un giorno si rompe, la cambiamo in negozio.`,pPantalla:`Schermo`,bPantalla:`OLED da {p} pollici, {x} per {y} pixel, fino a {z} Hz.`,pFrontal:`Fotocamera frontale e Face ID`,bFrontal:`{a} MP per i tuoi selfie e, accanto, i sensori che riconoscono il tuo viso.`,pBateria:`Batteria`,bBateria:`Si carica fino al 50% in circa {m} minuti. La sua capacità massima adesso: {s}.`,bBateriaNo:`Si carica fino al 50% in circa {m} minuti. Com’è quella di questo iPhone te lo diciamo su WhatsApp.`,pPlaca:`Scheda e chip {a}`,bPlaca:`Il cervello: CPU a {c} core, GPU a {g} core e tutta la memoria.`,pCamaras:`Fotocamere posteriori`,bCamaras:`{a}. Ognuna vede la strada da una distanza diversa.`,pHaptico:`Taptic Engine`,bHaptico:`Il motorino che ti dà un colpetto sul dito quando premi qualcosa.`,pAltavoz:`Altoparlante`,bAltavoz:`Quello in basso. Insieme alla capsula suona in stereo.`,pConector:`Connettore {a}`,bConector:`Qui entra il cavo, per caricarlo e spostare le tue cose.`,pIman:`Anello MagSafe`,bIman:`I magneti mettono il caricatore al posto giusto. Ricarica senza fili fino a {a} W.`,pChasis:`Scocca`,bChasis:`{m}. {d} e {p}.`,pTrasera:`Vetro posteriore`,bTrasera:`Si toglie da solo, senza smontare il resto del telefono.`,bTraseraC:`In Ceramic Shield. Si toglie da solo, senza smontare il resto del telefono.`},de:{fuera:`Außen`,uso:`An`,dentro:`Innen`,encender:`Einschalten`,seguir:`Benutzen`,detras:`Rückseite`,delante:`Vorderseite`,gira:`Dreh es mit dem Finger`,arrastra:`Zieh es, um es zu drehen`,acercar:`Vergrößern`,alejar:`Verkleinern`,vistas:`So siehst du es an`,movil:`{n} in 3D. Dreh es mit den Pfeiltasten.`,pantallaDe:`Display des {n}`,abrirlo:`Teile ansehen`,cerrarlo:`Wieder zusammenbauen`,interesa:`Ich möchte es`,atajos:`Probier es aus`,plano:`Dieser Browser kann es nicht in 3D zeigen, das Handy geht aber trotzdem an.`,nota:`Nachbau von Almantec nach den Maßen des Herstellers. iPhone, iOS, MagSafe und Dynamic Island sind Marken von Apple Inc.`,desliza:`Zum Öffnen nach oben streichen`,ahora:`jetzt`,aviso:`Dieses {n} sucht ein neues Zuhause. Öffne es und sieh, was es alles kann.`,bloquear:`Sperren`,apagar:`Ausschalten`,deslizaApagar:`zum Ausschalten ziehen`,cancelar:`Abbrechen`,inicio:`Zum Home-Bildschirm`,atras:`Zurück`,listo:`Fertig`,centro:`Kontrollzentrum`,cerrarCentro:`Kontrollzentrum schließen`,funciones:`Funktionen`,piezas:`Teile`,bateria:`Batterie`,fotos:`Fotos`,reloj:`Uhr`,calculadora:`Rechner`,tienda:`Almantec`,telefono:`Telefon`,mensajes:`Nachrichten`,camara:`Kamera`,ajustes:`Einstellungen`,linterna:`Lampe`,avion:`Flugmodus`,oscuro:`Dunkel`,claro:`Hell`,modoOscuro:`Dunkelmodus`,silencio:`Stumm`,sonido:`Klingelton`,brillo:`Helligkeit`,volumen:`Lautstärke`,si:`Ein`,no:`Aus`,consultar:`Auf Anfrage`,segunda:`Gebraucht`,original:`Originalteile und neue Batterie`,soloOriginal:`Alle Teile original`,enTienda:`Wir haben es im Laden`,precio:`Preis`,esteIphone:`Dieses iPhone`,info:`Info`,pantallaBrillo:`Anzeige & Helligkeit`,faceid:`Face ID`,aspecto:`Erscheinungsbild`,rModelo:`Modell`,rColor:`Farbe`,rCapacidad:`Speicher`,rSalud:`Maximale Kapazität`,rPantalla:`Display`,rResolucion:`Auflösung`,rFrecuencia:`Bildfrequenz`,rBrillo:`Maximale Helligkeit`,rChip:`Chip`,rCamaras:`Rückkameras`,rFrontal:`Frontkamera`,rZoom:`Optischer Zoom`,rPeso:`Gewicht`,rMedidas:`Maße`,rMaterial:`Material`,rConector:`Anschluss`,acero:`Edelstahl und Glas`,aluminio:`Aluminium und Glas`,ceramic:`Aluminium und Ceramic Shield`,pulgadas:`{a} Zoll`,nitsV:`{a} Nits`,hasta:`Bis zu {a}`,fuente:`Daten des Herstellers`,gbNota:`Ab Werk gab es {a}. Den Speicher von diesem sagen wir dir per WhatsApp.`,salud:`Batteriezustand`,saludSi:`So viel fasst diese Batterie noch, verglichen mit dem Neuzustand.`,saludNo:`So viel fasst eine Batterie noch, verglichen mit dem Neuzustand. Den Wert dieses iPhones sagen wir dir per WhatsApp.`,preguntar:`Per WhatsApp fragen`,carga:`Schnelles Laden`,cargaB:`Bis zu 50 % in rund {m} Minuten mit einem Netzteil ab {w} W.`,enchufar:`Anschließen`,desenchufar:`Abziehen`,cargando:`Lädt`,magsafe:`Kabelloses Laden mit MagSafe`,magsafeB:`Magnete halten es am Ladegerät, mit bis zu {a} W.`,verla:`Von innen ansehen`,minutos:`{a} Min.`,hz:`120 Hz`,hzB:`Das Bild wechselt bis zu 120-mal pro Sekunde, doppelt so oft wie bei 60 Hz. Hier siehst du es in Zeitlupe.`,oled:`OLED-Display`,oledB:`Jeder Bildpunkt geht einzeln aus, deshalb ist Schwarz wirklich schwarz.`,siempre:`Always-On`,siempreB:`Sperr es und schau hin: Die Uhrzeit bleibt an.`,nitsB:`Bis zu {a} Nits Helligkeit, draußen bis zu {b}.`,nitsC:`Bis zu {a} Nits Helligkeit.`,ultra:`Ultraweitwinkel`,main:`Hauptkamera`,tele:`Teleobjektiv`,selfi:`Front`,camaraB:`Öffne die Kamera und zoom auf die Burg.`,abrirCamara:`Kamera öffnen`,hacerFoto:`Foto aufnehmen`,foto:`FOTO`,flash:`Blitz`,zoom:`Zoom`,papel:`Almansa, aus Papier gebaut`,digital:`digitaler Zoom`,ultima:`Letztes Foto ansehen`,borrar:`Löschen`,suFoto:`Foto aus dem Laden`,tuFoto:`Dein Foto`,faceB:`Du schaust das Handy an und es öffnet sich. Die Sensoren sitzen oben neben der Frontkamera.`,probar:`Ausprobieren`,mirando:`Schaut hin …`,reconocido:`Erkannt`,isla:`Dynamic Island`,islaB:`Die schwarze Insel oben zeigt dir, was gerade läuft: Laden, Stoppuhr oder Stummmodus.`,chipT:`{a} Chip`,chipB:`{c}-Core CPU und {g}-Core GPU. Das Gehirn des Handys.`,camT:`{a}-MP-Kamera`,camB:`Mit {a}-fachem optischem Zoom. Zoom auf die Burg von Almansa und lies die Fahne.`,camB2:`Mit Ultraweitwinkel, damit alle draufpassen. Mach ein Foto von der Burg von Almansa.`,accion:`Action-Modus`,accionB:`Du filmst im Laufen und das Video bleibt ruhig.`,boton:`Action-Taste`,botonB:`Sie sitzt links über der Lautstärke. Hier schaltet sie das Handy stumm; was sie macht, bestimmst du.`,control:`Kamerasteuerung`,controlB:`Sie sitzt rechts unten. Einmal drücken und die Kamera öffnet sich.`,linternaB:`Schalte sie ein und dreh das Handy um.`,faceF:`Du schaust das Handy an und es öffnet sich, ganz ohne Tippen.`,cargaF:`Von 0 auf 50 % in rund {m} Minuten.`,verTodo:`Alle Daten`,crono:`Stoppuhr`,hora:`Uhrzeit`,iniciar:`Starten`,parar:`Stoppen`,vuelta:`Runde`,ceroCrono:`Löschen`,cronoB:`Starte sie und geh zum Home-Bildschirm: In der Insel läuft sie weiter.`,llamar:`Anrufen`,escribir:`Per WhatsApp schreiben`,tiendaB:`Neue Handys, gebrauchte Handys und Reparaturen. Almansa.`,nuevos:`Neue Handys`,usados:`Gebraucht`,arreglos:`Reparaturen`,accesorios:`Zubehör`,irA:`Das Handy schließt sich und du bist zurück im Laden.`,hola:`Hallo! Hier ist Almantec. Was möchtest du über dieses {n} wissen?`,auto:`Automatische Antworten`,q1:`Was kostet es?`,q2:`Wie ist die Batterie?`,q3:`Wie viel GB hat es?`,q4:`Ist alles original?`,q5:`Könnt ihr mir Fotos schicken?`,a1:`Es kostet {a}.`,a2:`Sie hat noch {a} ihrer maximalen Kapazität.`,a2n:`Sie ist neu und bei {a}.`,a3:`Es hat {a}.`,a4:`Ja, alle Teile sind original. Und die Batterie ist neu.`,a4s:`Ja, alle Teile sind original.`,a5:`Klar. Wir schicken sie dir per WhatsApp.`,q6:`Was ist dabei?`,a6:`Displayschutz, Hülle, Kopfhörer, ein kostenloser Batterietausch, wann du willst, und 1 Jahr Garantie.`,aNo:`Das sagen wir dir gleich per WhatsApp.`,seguirWa:`In WhatsApp weitermachen`,tocaPieza:`Tippe auf ein Teil`,anterior:`Voriges Teil`,siguiente:`Nächstes Teil`,dentroB:`Alle Teile an ihrem Platz. Tippe auf eins und erfahre, was es macht.`,arreglamos:`Falls es mal kaputtgeht, tauschen wir es im Laden aus.`,pPantalla:`Display`,bPantalla:`{p}-Zoll-OLED mit {x} mal {y} Pixeln, bis zu {z} Hz.`,pFrontal:`Frontkamera und Face ID`,bFrontal:`{a} MP für deine Selfies und daneben die Sensoren, die dein Gesicht erkennen.`,pBateria:`Batterie`,bBateria:`Lädt bis zu 50 % in rund {m} Minuten. Ihre maximale Kapazität jetzt: {s}.`,bBateriaNo:`Lädt bis zu 50 % in rund {m} Minuten. Wie es um die dieses iPhones steht, sagen wir dir per WhatsApp.`,pPlaca:`Platine und {a} Chip`,bPlaca:`Das Gehirn: {c}-Core CPU, {g}-Core GPU und der ganze Speicher.`,pCamaras:`Rückkameras`,bCamaras:`{a}. Jede sieht die Straße aus einer anderen Entfernung.`,pHaptico:`Taptic Engine`,bHaptico:`Der kleine Motor, der deinem Finger beim Drücken einen Stups gibt.`,pAltavoz:`Lautsprecher`,bAltavoz:`Der untere. Zusammen mit dem Hörer klingt es in Stereo.`,pConector:`{a} Anschluss`,bConector:`Hier kommt das Kabel rein, zum Laden und zum Übertragen deiner Daten.`,pIman:`MagSafe Ring`,bIman:`Seine Magnete bringen das Ladegerät an die richtige Stelle. Kabellos laden mit bis zu {a} W.`,pChasis:`Gehäuse`,bChasis:`{m}. {d} und {p}.`,pTrasera:`Rückglas`,bTrasera:`Es geht einzeln ab, ohne den Rest des Handys zu zerlegen.`,bTraseraC:`Aus Ceramic Shield. Es geht einzeln ab, ohne den Rest des Handys zu zerlegen.`},ar:{fuera:`من الخارج`,uso:`قيد التشغيل`,dentro:`من الداخل`,encender:`شغّله`,seguir:`استخدمه`,detras:`شاهده من الخلف`,delante:`شاهده من الأمام`,gira:`أدِره بإصبعك`,arrastra:`اسحبه لتدويره`,acercar:`تكبير`,alejar:`تصغير`,vistas:`طرق عرضه`,movil:`{n} بالأبعاد الثلاثة. أدِره بأسهم لوحة المفاتيح.`,pantallaDe:`شاشة {n}`,abrirlo:`شاهد القطع`,cerrarlo:`أعد تركيبه`,interesa:`يهمّني`,atajos:`جرّبه`,plano:`لا يمكن لهذا المتصفح عرضه بالأبعاد الثلاثة، لكن الهاتف يعمل على أي حال.`,nota:`إعادة بناء من Almantec وفق مقاسات الشركة المصنّعة. iPhone وiOS وMagSafe وDynamic Island علامات تجارية لشركة Apple Inc.`,desliza:`اسحب لأعلى للفتح`,ahora:`الآن`,aviso:`هذا الـ{n} يبحث عن صاحب. افتحه وشاهد كل ما يفعله.`,bloquear:`قفل`,apagar:`إيقاف التشغيل`,deslizaApagar:`اسحب لإيقاف التشغيل`,cancelar:`إلغاء`,inicio:`إلى الشاشة الرئيسية`,atras:`رجوع`,listo:`تم`,centro:`مركز التحكم`,cerrarCentro:`إغلاق مركز التحكم`,funciones:`المزايا`,piezas:`القطع`,bateria:`البطارية`,fotos:`الصور`,reloj:`الساعة`,calculadora:`الحاسبة`,tienda:`Almantec`,telefono:`الهاتف`,mensajes:`الرسائل`,camara:`الكاميرا`,ajustes:`الإعدادات`,linterna:`المصباح`,avion:`نمط الطيران`,oscuro:`داكن`,claro:`فاتح`,modoOscuro:`النمط الداكن`,silencio:`صامت`,sonido:`رنين`,brillo:`الإضاءة`,volumen:`مستوى الصوت`,si:`مفعّل`,no:`متوقف`,consultar:`اسألنا`,segunda:`مستعمل`,original:`قطع أصلية وبطارية جديدة`,soloOriginal:`كل القطع أصلية`,enTienda:`متوفر لدينا في المتجر`,precio:`السعر`,esteIphone:`هذا الـiPhone`,info:`حول`,pantallaBrillo:`الشاشة والإضاءة`,faceid:`Face ID`,aspecto:`المظهر`,rModelo:`الطراز`,rColor:`اللون`,rCapacidad:`السعة`,rSalud:`أقصى سعة للبطارية`,rPantalla:`الشاشة`,rResolucion:`الدقة`,rFrecuencia:`معدل التحديث`,rBrillo:`أقصى سطوع`,rChip:`الشريحة`,rCamaras:`الكاميرات الخلفية`,rFrontal:`الكاميرا الأمامية`,rZoom:`التقريب البصري`,rPeso:`الوزن`,rMedidas:`المقاسات`,rMaterial:`المادة`,rConector:`الموصل`,acero:`فولاذ مقاوم للصدأ وزجاج`,aluminio:`ألمنيوم وزجاج`,ceramic:`ألمنيوم وCeramic Shield`,pulgadas:`{a} بوصة`,nitsV:`{a} شمعة/م²`,hasta:`حتى {a}`,fuente:`بيانات الشركة المصنّعة`,gbNota:`صدر من المصنع بسعات {a}. نخبرك بسعة هذا الجهاز عبر واتساب.`,salud:`صحة البطارية`,saludSi:`ما تبقّى من سعة هذه البطارية مقارنةً بحالتها وهي جديدة.`,saludNo:`ما تبقّى من سعة البطارية مقارنةً بحالتها وهي جديدة. نخبرك بحالة بطارية هذا الـiPhone عبر واتساب.`,preguntar:`اسأل عبر واتساب`,carga:`الشحن السريع`,cargaB:`حتى 50% في نحو {m} دقيقة بمحوّل بقدرة {w} واط أو أكثر.`,enchufar:`وصّله بالشاحن`,desenchufar:`افصله`,cargando:`جارٍ الشحن`,magsafe:`شحن MagSafe اللاسلكي`,magsafeB:`تثبّته المغناطيسات على الشاحن بقدرة تصل إلى {a} واط.`,verla:`شاهدها من الداخل`,minutos:`{a} دقيقة`,hz:`120 هرتز`,hzB:`تتغيّر الصورة حتى 120 مرة في الثانية، أي ضعف شاشة 60 هرتز. تراها هنا بالحركة البطيئة.`,oled:`شاشة OLED`,oledB:`تنطفئ كل نقطة وحدها، فيكون الأسود أسودَ حقًا.`,siempre:`شاشة تعمل دائمًا`,siempreB:`اقفله وانظر: تبقى الساعة ظاهرة.`,nitsB:`سطوع يصل إلى {a} شمعة/م²، و{b} في الخارج.`,nitsC:`سطوع يصل إلى {a} شمعة/م².`,ultra:`واسعة للغاية`,main:`رئيسية`,tele:`تقريب`,selfi:`أمامية`,camaraB:`افتح الكاميرا واقترب من القلعة.`,abrirCamara:`افتح الكاميرا`,hacerFoto:`التقط صورة`,foto:`صورة`,flash:`الفلاش`,zoom:`التقريب`,papel:`ألمانسا من الورق`,digital:`تقريب رقمي`,ultima:`شاهد آخر صورة`,borrar:`حذف`,suFoto:`صورة من المتجر`,tuFoto:`صورتك`,faceB:`تنظر إلى الهاتف فيُفتح. المستشعرات في الأعلى بجانب الكاميرا الأمامية.`,probar:`جرّب`,mirando:`جارٍ التعرّف…`,reconocido:`تم التعرّف`,isla:`Dynamic Island`,islaB:`تخبرك الجزيرة السوداء في الأعلى بما يحدث: الشحن أو ساعة الإيقاف أو الوضع الصامت.`,chipT:`شريحة {a}`,chipB:`وحدة معالجة مركزية بـ{c} أنوية ووحدة رسومات بـ{g} أنوية. إنها دماغ الهاتف.`,camT:`كاميرا {a} ميجابكسل`,camB:`مع تقريب بصري {a}x. اقترب من قلعة ألمانسا وشاهد رايتها.`,camB2:`مع عدسة واسعة للغاية تتسع للجميع. التقط صورة لقلعة ألمانسا.`,accion:`نمط الحركة`,accionB:`صوّر وأنت تركض ويبقى الفيديو ثابتًا.`,boton:`زر الإجراءات`,botonB:`على اليسار فوق زر الصوت. هنا يجعل الهاتف صامتًا، وأنت تختار وظيفته.`,control:`زر التحكم في الكاميرا`,controlB:`على اليمين في الأسفل. اضغطه فتُفتح الكاميرا.`,linternaB:`شغّله ثم أدِر الهاتف.`,faceF:`تنظر إلى الهاتف فيُفتح دون أن تلمس شيئًا.`,cargaF:`من 0 إلى 50% في نحو {m} دقيقة.`,verTodo:`كل بياناته`,crono:`ساعة الإيقاف`,hora:`الوقت`,iniciar:`ابدأ`,parar:`أوقف`,vuelta:`دورة`,ceroCrono:`إعادة تعيين`,cronoB:`شغّلها واخرج إلى الشاشة الرئيسية: يستمر العدّ في الجزيرة.`,llamar:`اتصل`,escribir:`راسلنا عبر واتساب`,tiendaB:`هواتف جديدة ومستعملة وتصليح. ألمانسا.`,nuevos:`هواتف جديدة`,usados:`مستعملة`,arreglos:`التصليح`,accesorios:`الإكسسوارات`,irA:`يُغلق الهاتف وتعود إلى المتجر.`,hola:`مرحبًا! هنا Almantec. ماذا تريد أن تعرف عن هذا الـ{n}؟`,auto:`ردود تلقائية`,q1:`كم سعره؟`,q2:`كيف حال البطارية؟`,q3:`كم سعته؟`,q4:`هل كل القطع أصلية؟`,q5:`هل ترسلون لي صورًا؟`,a1:`سعره {a}.`,a2:`سعتها الآن {a} من السعة القصوى.`,a2n:`جديدة، ونسبتها {a}.`,a3:`سعته {a}.`,a4:`نعم، كل القطع أصلية، والبطارية جديدة.`,a4s:`نعم، كل القطع أصلية.`,a5:`بالتأكيد، نرسلها لك عبر واتساب.`,q6:`ما الذي يشمله السعر؟`,a6:`واقي شاشة وغطاء حماية وسماعات وتغيير بطارية مجاني مرة واحدة متى قررت، وضمان لمدة سنة.`,aNo:`نخبرك حالًا عبر واتساب.`,seguirWa:`تابع على واتساب`,tocaPieza:`المس قطعة`,anterior:`القطعة السابقة`,siguiente:`القطعة التالية`,dentroB:`كل القطع في مكانها. المس واحدة لتعرف وظيفتها.`,arreglamos:`إذا تعطّلت يومًا فنحن نستبدلها في المتجر.`,pPantalla:`الشاشة`,bPantalla:`OLED مقاس {p} بوصة، {x} في {y} بكسل، حتى {z} هرتز.`,pFrontal:`الكاميرا الأمامية وFace ID`,bFrontal:`{a} ميجابكسل لصور السيلفي، وبجانبها المستشعرات التي تتعرّف على وجهك.`,pBateria:`البطارية`,bBateria:`تُشحن حتى 50% في نحو {m} دقيقة. أقصى سعة لها الآن: {s}.`,bBateriaNo:`تُشحن حتى 50% في نحو {m} دقيقة. نخبرك بحالة بطارية هذا الـiPhone عبر واتساب.`,pPlaca:`اللوحة وشريحة {a}`,bPlaca:`الدماغ: معالج بـ{c} أنوية ورسومات بـ{g} أنوية وكل الذاكرة.`,pCamaras:`الكاميرات الخلفية`,bCamaras:`{a}. كل واحدة ترى الشارع من مسافة مختلفة.`,pHaptico:`Taptic Engine`,bHaptico:`المحرّك الصغير الذي ينقر إصبعك عندما تضغط على شيء.`,pAltavoz:`مكبّر الصوت`,bAltavoz:`السفلي. مع سمّاعة المكالمات يصدر صوتًا ستيريو.`,pConector:`موصل {a}`,bConector:`من هنا يدخل الكابل لشحنه ونقل ملفاتك.`,pIman:`حلقة MagSafe`,bIman:`تضع مغناطيساتها الشاحن في مكانه. شحن لاسلكي حتى {a} واط.`,pChasis:`الهيكل`,bChasis:`{m}. {d} و{p}.`,pTrasera:`الزجاج الخلفي`,bTrasera:`يُنزع وحده دون تفكيك باقي الهاتف.`,bTraseraC:`من Ceramic Shield. يُنزع وحده دون تفكيك باقي الهاتف.`}},nx=(e,t={},n=!1)=>e.replace(/\{(\w+)\}/g,(e,r)=>r in t?n&&/[A-Za-z0-9]/.test(String(t[r]))?`⁦${t[r]}⁩`:String(t[r]):e),rx={pantalla:[`pPantalla`,`bPantalla`],frontal:[`pFrontal`,`bFrontal`],bateria:[`pBateria`,`bBateria`],placa:[`pPlaca`,`bPlaca`],camaras:[`pCamaras`,`bCamaras`],haptico:[`pHaptico`,`bHaptico`],altavoz:[`pAltavoz`,`bAltavoz`],conector:[`pConector`,`bConector`],iman:[`pIman`,`bIman`],chasis:[`pChasis`,`bChasis`],trasera:[`pTrasera`,`bTrasera`]},ix=[`pantalla`,`bateria`,`altavoz`,`conector`,`trasera`],ax=()=>matchMedia(`(min-width: 900px)`).matches;function ox({m:n,hoja:r,dir:i}){let a=(0,e.useRef)(null),[o,s]=(0,e.useState)({k:.5,x:0,y:0});return(0,e.useLayoutEffect)(()=>{let e=a.current.parentElement,t=()=>{let t=e.clientWidth,a=e.clientHeight,o=r.current.getBoundingClientRect(),c=o.height>0&&o.width<t*.7,l=t-(c?o.width+50:0),u=a-66-(o.height&&!c?o.height:8),d=Math.min(u/(n.pt[1]+26),(l-14)/(n.pt[0]+26));s({k:d,x:l/2+(c&&i===`rtl`?o.width+50:0),y:62+u/2})};t();let o=new ResizeObserver(t);return o.observe(e),o.observe(r.current),()=>o.disconnect()},[n,r,i]),(0,t.jsx)(`div`,{ref:a,className:`m3-plano`,children:(0,t.jsx)(`div`,{style:{left:o.x,top:o.y,width:n.pt[0],height:n.pt[1],borderWidth:12,borderRadius:n.radio+12,transform:`translate(-50%, -50%) scale(${o.k})`},children:(0,t.jsx)(l8,{})})})}var sx=document.createElement(`style`);sx.id=`movil3d`,sx.textContent=r+n,document.getElementById(`movil3d`)||document.head.append(sx),window.almantec.Visor=function({u:n,i:r,calm:i,wa:a,fondo:o,cerrar:s,onClose:c,irA:l,atras:u}){let d=(0,e.useMemo)(()=>ex(n),[n]),f=cn[n.text],p=tx[r.lang]??tx.es,m=r.t(`locale`),h=(0,e.useCallback)((e,t)=>nx(p[e],t,r.dir===`rtl`),[p,r.dir]),g=(0,e.useCallback)((e,t=0)=>new Intl.NumberFormat(m,{minimumFractionDigits:t,maximumFractionDigits:2}).format(e),[m]),[_,v]=(0,e.useState)(`giro`),[b,S]=(0,e.useState)(null),[C,w]=(0,e.useState)(h6),[T,E]=(0,e.useState)(!1),[D,O]=(0,e.useState)(!1),[k,A]=(0,e.useState)(!1),M=(0,e.useRef)(null),N=(0,e.useRef)(null),P=(0,e.useRef)(null),te=(0,e.useRef)(null),re=(0,e.useRef)(null),ie=(0,e.useRef)(null),ae=(0,e.useRef)(null),F=(0,e.useRef)(null),I=(0,e.useRef)(null),oe=(0,e.useRef)({e:C,modo:_});oe.current={e:C,modo:_};let R=(0,e.useCallback)(e=>w(t=>({...t,...typeof e==`function`?e(t):e})),[]),se=(0,e.useRef)(0),ce=(0,e.useCallback)(e=>R({aviso:{q:e,n:++se.current}}),[R]),le=C.fase!==`apagado`&&(C.fase!==`dormido`||d.siempre),ue=C.fase!==`apagado`,de=(0,e.useCallback)(e=>{if(v(e),e!==`piezas`&&S(null),A(!0),e===`uso`){let e=oe.current.e.fase;e===`apagado`?R({...h6,fotos:oe.current.e.fotos,oscuro:oe.current.e.oscuro,fase:`arranca`}):e===`dormido`&&R({fase:`bloqueado`})}},[R]);(0,e.useEffect)(()=>{if(C.fase!==`arranca`)return;let e=setTimeout(()=>R({fase:`bloqueado`}),i?500:2350);return()=>clearTimeout(e)},[C.fase,i,R]);let pe=(0,e.useCallback)(e=>{v(`piezas`),S(e??null)},[]),me=(0,e.useCallback)((e,t=``,n)=>R({app:e,pag:t,desde:n??null,fase:`abierto`,centro:!1}),[R]),he=(0,e.useCallback)(()=>R({app:null,centro:!1}),[R]),_e=(0,e.useCallback)(e=>{let t=oe.current.e,n=t.fase!==`apagado`&&t.fase!==`arranca`;e===`encender`?t.fase===`apagado`?de(`uso`):n&&(R(t.fase===`dormido`?{fase:`bloqueado`}:{fase:`dormido`,centro:!1,apagando:!1}),t.fase===`dormido`&&de(`uso`)):n&&((e===`mas`||e===`menos`)&&R({volumen:Math.min(1,Math.max(0,t.volumen+(e===`mas`?.125:-.125))),vol:Date.now()}),(e===`silencio`||e===`accion`)&&(R({silencio:!t.silencio}),ce(t.silencio?`sonido`:`silencio`)),e===`control`&&(me(`camara`),de(`uso`)))},[me,ce,de,R]),ye=e=>()=>{oe.current.e.fase===`apagado`&&de(`uso`),e()},be=(0,e.useRef)({boton:_e,ir:de});be.current={boton:_e,ir:de},(0,e.useLayoutEffect)(()=>{let e;try{e=new m6(P.current,te.current,N.current,d,n.text,f.chip.split(` `)[0],i,{pieza:e=>S(t=>e===t?null:e),boton:e=>be.current.boton(e),pantalla:()=>be.current.ir(`uso`),tocada:()=>A(!0),perdida:()=>{c(),E(!0)},cuadro:e=>{let t=e.sombra,n=re.current.style;n.transform=`translate(${t.x}px, ${t.y}px) scale(${t.w*1.35/100}, ${Math.max(.6,t.w/240)})`,n.opacity=String(t.o),O(e.deEspaldas),ie.current?.children.length&&e.movil.piezas.forEach((t,n)=>{let r=ie.current.children[n];if(!r)return;let i=e.punto(t);r.style.transform=`translate(${i.x.toFixed(1)}px, ${i.y.toFixed(1)}px)`,ie.current.style.opacity=String(Math.max(0,e.abierto*2.5-1.5))})}})}catch{E(!0);return}I.current=e;let t=M.current;N.current.style.perspective=``;let a=()=>{let n=t.clientWidth,i=t.clientHeight,a=ae.current.getBoundingClientRect(),o=t.getBoundingClientRect(),s=F.current,c=s.hidden?null:s.getBoundingClientRect(),l=c&&(n>=900||c.width<n*.7),u=oe.current.modo===`uso`,d=r.dir===`rtl`,f=a.bottom-o.top+(u?5:14);e.mide(n,i,{arriba:f,abajo:c&&!l?c.height+4:u?7:24,inicio:(l&&d?c.width+40:0)+6,fin:(l&&!d?c.width+40:0)+6}),te.current.parentElement.style.perspective=`${e.hondo}px`};a();let o=new ResizeObserver(a);o.observe(t),o.observe(F.current),o.observe(ae.current);let s=window;/^(localhost|127\.)/.test(location.hostname)&&(s.escena3d={E:e,mide:a});let c=()=>{o.disconnect(),e.cierra(),I.current=null};return c},[d,n.text,f.chip,i,r.dir]),(0,e.useLayoutEffect)(()=>{I.current?.mira(_)},[_]),(0,e.useLayoutEffect)(()=>{I.current?.elige(_===`piezas`?b:null)},[b,_]),(0,e.useEffect)(()=>{I.current?.enciende(+!!le)},[le]),(0,e.useEffect)(()=>{I.current?.linterna(C.linterna),C.linterna&&oe.current.modo===`uso`&&I.current?.asoma()},[C.linterna]);let Se=(0,e.useMemo)(()=>[`pantalla`,`frontal`,`bateria`,`placa`,`camaras`,`haptico`,`altavoz`,`conector`,`iman`,`chasis`,...d.uni||!d.isla?[`trasera`]:[]],[d]),B=e=>S(t=>Se[(Se.indexOf(t??``)+(t?e:e>0?1:Se.length)+Se.length)%Se.length]),Ce=e=>{let t=Math.PI/12,n=I.current;if(!n||e.target!==N.current)return;let r={ArrowLeft:()=>n.gira(-t),ArrowRight:()=>n.gira(t),ArrowUp:()=>n.gira(0,-t/1.5),ArrowDown:()=>n.gira(0,t/1.5),"+":()=>n.acerca(1.2),"-":()=>n.acerca(1/1.2),Enter:()=>de(`uso`)};r[e.key]&&(e.preventDefault(),A(!0),r[e.key]())};(0,e.useEffect)(()=>(u.current=()=>{let e=oe.current,t=e.modo===`uso`&&(!!e.e.app||e.e.centro||e.e.apagando);return t&&R({app:null,centro:!1,apagando:!1}),t},()=>{u.current=null}),[u,R]);let V=r.t(`ask`),H=n.price===null?null:r.eurTag(n.price),Te=r.colorName(n.color),Ee=n.storage?on(n.storage):null,et={e:C,set:R,u:n,m:d,d:f,t:h,num:g,locale:m,dir:r.dir,calm:i,color:Te,precio:H,sinPrecio:V,wa:a,gb:Ee,fondo:o,avisa:ce,abre:me,inicio:he,piezas:pe,tienda:l},tt=e=>{let[t,r]=rx[e],i={a:e===`placa`?f.chip:e===`conector`?f.puerto:e===`frontal`?f.frontal[0]:e===`iman`?f.magsafe:e===`camaras`?hb(f):``,p:e===`chasis`?`${g(f.peso)} g`:g(f.pulgadas,1),x:f.px[0],y:f.px[1],z:f.hz,m:e===`chasis`?h(f.material):f.minutos,s:`${n.battery} %`,c:f.cpu,g:f.gpu,d:`${g(f.medidas[0])} × ${g(f.medidas[1])} × ${g(f.medidas[2])} cm`},a=e===`bateria`&&n.battery===null?`bBateriaNo`:e===`trasera`&&f.material===`ceramic`?`bTraseraC`:r;return[h(t,i),h(a,i)]},nt=[[`giro`,`fuera`],[`uso`,`uso`],[`piezas`,`dentro`]],[it,at]=b?tt(b):[``,``],ot=r.dir===`rtl`?ne:ee,st=r.dir===`rtl`?ee:ne,ct=(0,t.jsxs)(`a`,{className:`m3-boton`,"data-w":!0,href:a,"data-note":n.id,target:`_blank`,rel:`noopener`,children:[(0,t.jsx)(ve,{"aria-hidden":!0}),h(`interesa`)]});return(0,t.jsx)(g6.Provider,{value:et,children:(0,t.jsxs)(`div`,{ref:M,className:`m3`,"data-modo":_,style:{"--fondo":o},children:[(0,t.jsxs)(`div`,{ref:N,className:`m3-zona`,tabIndex:0,role:`group`,"aria-label":h(`movil`,{n:n.name}),onKeyDown:Ce,onDoubleClick:()=>{_===`giro`&&I.current?.voltea()},children:[!T&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(`div`,{ref:re,className:`m3-sombra`,"aria-hidden":!0}),(0,t.jsx)(`div`,{ref:te,className:`m3-luz`,inert:_!==`uso`||void 0,children:(0,t.jsx)(l8,{})}),(0,t.jsx)(`canvas`,{ref:P,"aria-hidden":!0})]}),T&&(0,t.jsx)(ox,{m:d,hoja:F,dir:r.dir}),_===`piezas`&&!T&&(0,t.jsx)(`div`,{ref:ie,className:`m3-puntos`,"data-uno":b?``:void 0,style:{opacity:0},children:(I.current?.movil.piezas??[]).map(e=>(0,t.jsx)(`button`,{type:`button`,className:`m3-punto`,"aria-label":tt(e.id)[0],"aria-pressed":e.id===b,onClick:()=>S(e.id===b?null:e.id)},e.id))})]}),(0,t.jsxs)(`div`,{ref:ae,className:`m3-barra`,children:[_===`uso`&&ue?(0,t.jsx)(`button`,{type:`button`,className:`m3-redondo`,"aria-label":h(`bloquear`),title:h(`bloquear`),onClick:()=>_e(`encender`),children:(0,t.jsx)(ge,{"aria-hidden":!0})}):(0,t.jsx)(`span`,{}),(0,t.jsx)(`div`,{className:`m3-vistas`,role:`group`,"aria-label":h(`vistas`),children:nt.map(([e,n])=>(0,t.jsx)(`button`,{type:`button`,"aria-pressed":_===e,onClick:()=>de(e),children:h(n)},e))}),(0,t.jsx)(`button`,{type:`button`,className:`m3-redondo`,"aria-label":s,onClick:c,children:(0,t.jsx)(Tt,{"aria-hidden":!0})})]}),_===`giro`&&!T&&(0,t.jsxs)(`p`,{className:`m3-pista`,"data-fuera":k||void 0,"aria-hidden":!0,children:[(0,t.jsx)(xe,{}),h(matchMedia(`(pointer: fine)`).matches?`arrastra`:`gira`)]}),(0,t.jsxs)(`div`,{ref:F,className:`m3-hoja`,hidden:_===`uso`&&!ax(),children:[_!==`piezas`&&(0,t.jsxs)(`div`,{className:_===`uso`?`m3-solo-ancho`:``,children:[(0,t.jsx)(`h2`,{className:`m3-nombre`,children:(0,t.jsx)(`bdi`,{children:n.name})}),(0,t.jsx)(`p`,{className:`m3-dato`,children:(0,t.jsxs)(`span`,{children:[(0,t.jsxs)(`span`,{children:[(0,t.jsx)(`b`,{style:{background:n.hex},"aria-hidden":!0}),Te]}),Ee&&(0,t.jsx)(`span`,{children:(0,t.jsx)(`bdi`,{children:Ee})}),(0,t.jsx)(`span`,{children:h(`segunda`)}),(0,t.jsx)(`span`,{className:`m3-precio`,children:H??V})]})})]}),_===`giro`&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(`div`,{className:`m3-fila`,children:[(0,t.jsxs)(`button`,{type:`button`,className:`m3-boton`,"data-a":!0,onClick:()=>de(`uso`),children:[(0,t.jsx)(we,{"aria-hidden":!0}),h(ue?`seguir`:`encender`)]}),(0,t.jsxs)(`button`,{type:`button`,className:`m3-boton`,disabled:T,onClick:()=>{A(!0),I.current?.voltea()},children:[(0,t.jsx)(yt,{"aria-hidden":!0}),h(D?`delante`:`detras`)]})]}),(0,t.jsxs)(`div`,{className:`m3-fila`,children:[(0,t.jsxs)(`button`,{type:`button`,className:`m3-boton`,onClick:()=>de(`piezas`),children:[(0,t.jsx)(fe,{"aria-hidden":!0}),h(`abrirlo`)]}),ct]})]}),_===`uso`&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(`h3`,{className:`m3-solo-ancho`,children:(0,t.jsx)(`b`,{children:h(`atajos`)})}),(0,t.jsx)(`ul`,{className:`m3-lista`,"data-dos":!0,children:[[lt,`funciones`,()=>me(`funciones`)],[j,`camara`,()=>me(`camara`)],[x,`bateria`,()=>me(`ajustes`,`bateria`)],[rt,`info`,()=>me(`ajustes`,`info`)],[z,`modoOscuro`,()=>R(e=>({oscuro:!e.oscuro}))],[L,`linterna`,()=>{R(e=>({linterna:!e.linterna})),C.linterna||ce(`linterna`)}],[y,`piezas`,()=>pe()],[we,`apagar`,()=>R({apagando:!0,centro:!1,fase:`abierto`})]].map(([e,n,r])=>(0,t.jsx)(`li`,{children:(0,t.jsxs)(`button`,{type:`button`,onClick:ye(r),children:[(0,t.jsx)(e,{"aria-hidden":!0}),h(n)]})},n))}),ct]}),_===`piezas`&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(`section`,{className:`m3-pieza`,"aria-live":`polite`,children:[(0,t.jsxs)(`header`,{children:[(0,t.jsx)(`h3`,{children:b?it:h(`tocaPieza`)}),(0,t.jsxs)(`div`,{children:[(0,t.jsx)(`button`,{type:`button`,className:`m3-redondo`,"aria-label":h(`anterior`),onClick:()=>B(-1),children:(0,t.jsx)(ot,{"aria-hidden":!0})}),(0,t.jsx)(`button`,{type:`button`,className:`m3-redondo`,"aria-label":h(`siguiente`),onClick:()=>B(1),children:(0,t.jsx)(st,{"aria-hidden":!0})})]})]}),(0,t.jsx)(`p`,{children:b?at:h(`dentroB`)}),b&&ix.includes(b)&&(0,t.jsx)(`small`,{children:h(`arreglamos`)})]}),(0,t.jsx)(`ul`,{className:`m3-lista`,children:Se.map((e,n)=>(0,t.jsx)(`li`,{children:(0,t.jsxs)(`button`,{type:`button`,"aria-pressed":e===b,onClick:()=>S(e===b?null:e),children:[(0,t.jsx)(`span`,{"aria-hidden":!0,children:n+1}),tt(e)[0]]})},e))})]}),(0,t.jsxs)(`p`,{className:`m3-nota ${_===`giro`?``:`m3-solo-ancho`}`,children:[T?h(`plano`)+` `:``,h(`nota`)]})]})]})})}})(almantec.React,almantec.jsx);