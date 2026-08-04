<template>
  <div>
    <div
      id="tp-widget-wrapper"
      class="tp-widget-wrapper visible"
    >
      <div
        id="wrapper-company-info"
        class="wrapper-company-info flex flex-col gap-12 text-center"
      >
        <!-- Human Score -->
        <div class="tp-widget-humanscore text-center">
          <div
            id="trust-score"
            class="trust-score text-4xl lg:text-7xl font-serif font-light"
            role="text"
          >
            "Excellent"
          </div>
          <p id="translations-main">
            Rated 4.7 / 5 based on <strong class="bold-underline">953 reviews</strong> on Trustpilot
          </p>
        </div>
        <UButton
          id="tp-widget-profile-link"
          variant="outline"
          size="xl"
          trailing-icon="i-lucide-arrow-right"
          color="neutral"
          class="tp-widget-profile-link mx-auto flex"
          target="_blank"
          rel="noopener noreferrer"
          :to="`https://www.trustpilot.com/review/breakoutprop.com?utm_medium=trustbox&amp;utm_source=Grid`"
          aria-label="Trustpilot reviews. Rated Excellent. 4.7 out of 5. Based on 953 reviews on Trustpilot. Click to view Trustpilot profile."
        >
          <div
            id="tp-widget-logo"
            class="tp-widget-logo w-40 mx-auto pb-2"
          >
            <svg
              role="img"
              viewBox="0 0 126 31"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title id="trustpilotLogo-fu8r59uiizb">Trustpilot</title>
              <path
                class="tp-logo__text"
                d="M33.074774 11.07005H45.81806v2.364196h-5.010656v13.290316h-2.755306V13.434246h-4.988435V11.07005h.01111zm12.198892 4.319629h2.355341v2.187433h.04444c.077771-.309334.222203-.60762.433295-.894859.211092-.287239.466624-.56343.766597-.79543.299972-.243048.633276-.430858.999909-.585525.366633-.14362.744377-.220953 1.12212-.220953.288863 0 .499955.011047.611056.022095.1111.011048.222202.033143.344413.04419v2.408387c-.177762-.033143-.355523-.055238-.544395-.077333-.188872-.022096-.366633-.033143-.544395-.033143-.422184 0-.822148.08838-1.199891.254096-.377744.165714-.699936.41981-.977689.740192-.277753.331429-.499955.729144-.666606 1.21524-.166652.486097-.244422 1.03848-.244422 1.668195v5.39125h-2.510883V15.38968h.01111zm18.220567 11.334883H61.02779v-1.579813h-.04444c-.311083.574477-.766597 1.02743-1.377653 1.369908-.611055.342477-1.233221.51924-1.866497.51924-1.499864 0-2.588654-.364573-3.25526-1.104765-.666606-.740193-.999909-1.856005-.999909-3.347437V15.38968h2.510883v6.948968c0 .994288.188872 1.701337.577725 2.1101.377744.408763.922139.618668 1.610965.618668.533285 0 .96658-.077333 1.322102-.243048.355524-.165714.644386-.37562.855478-.65181.222202-.265144.377744-.596574.477735-.972194.09999-.37562.144431-.784382.144431-1.226288v-6.573349h2.510883v11.323836zm4.27739-3.634675c.07777.729144.355522 1.237336.833257 1.535623.488844.287238 1.06657.441905 1.744286.441905.233312 0 .499954-.022095.799927-.055238.299973-.033143.588836-.110476.844368-.209905.266642-.099429.477734-.254096.655496-.452954.166652-.198857.244422-.452953.233312-.773335-.01111-.320381-.133321-.585525-.355523-.784382-.222202-.209906-.499955-.364573-.844368-.497144-.344413-.121525-.733267-.232-1.17767-.320382-.444405-.088381-.888809-.18781-1.344323-.287239-.466624-.099429-.922138-.232-1.355432-.37562-.433294-.14362-.822148-.342477-1.166561-.596573-.344413-.243048-.622166-.56343-.822148-.950097-.211092-.386668-.311083-.861716-.311083-1.436194 0-.618668.155542-1.12686.455515-1.54667.299972-.41981.688826-.75124 1.14434-1.005336.466624-.254095.97769-.430858 1.544304-.541334.566615-.099429 1.11101-.154667 1.622075-.154667.588836 0 1.15545.066286 1.688736.18781.533285.121524 1.02213.320381 1.455423.60762.433294.276191.788817.640764 1.07768 1.08267.288863.441905.466624.98324.544395 1.612955h-2.621984c-.122211-.596572-.388854-1.005335-.822148-1.204193-.433294-.209905-.933248-.309334-1.488753-.309334-.177762 0-.388854.011048-.633276.04419-.244422.033144-.466624.088382-.688826.165715-.211092.077334-.388854.198858-.544395.353525-.144432.154667-.222203.353525-.222203.60762 0 .309335.111101.552383.322193.740193.211092.18781.488845.342477.833258.475048.344413.121524.733267.232 1.177671.320382.444404.088381.899918.18781 1.366542.287239.455515.099429.899919.232 1.344323.37562.444404.14362.833257.342477 1.17767.596573.344414.254095.622166.56343.833258.93905.211092.37562.322193.850668.322193 1.40305 0 .673906-.155541 1.237336-.466624 1.712385-.311083.464001-.711047.850669-1.199891 1.137907-.488845.28724-1.04435.508192-1.644295.640764-.599946.132572-1.199891.198857-1.788727.198857-.722156 0-1.388762-.077333-1.999818-.243048-.611056-.165714-1.14434-.408763-1.588745-.729144-.444404-.33143-.799927-.740192-1.05546-1.226289-.255532-.486096-.388853-1.071621-.411073-1.745528h2.533103v-.022095zm8.288135-7.700208h1.899828v-3.402675h2.510883v3.402675h2.26646v1.867052h-2.26646v6.054109c0 .265143.01111.486096.03333.684954.02222.18781.07777.353524.155542.486096.07777.132572.199981.232.366633.298287.166651.066285.377743.099428.666606.099428.177762 0 .355523 0 .533285-.011047.177762-.011048.355523-.033143.533285-.077334v1.933338c-.277753.033143-.555505.055238-.811038.088381-.266642.033143-.533285.04419-.811037.04419-.666606 0-1.199891-.066285-1.599855-.18781-.399963-.121523-.722156-.309333-.944358-.552381-.233313-.243049-.377744-.541335-.466625-.905907-.07777-.364573-.13332-.784383-.144431-1.248384v-6.683825h-1.899827v-1.889147h-.02222zm8.454788 0h2.377562V16.9253h.04444c.355523-.662858.844368-1.12686 1.477644-1.414098.633276-.287239 1.310992-.430858 2.055369-.430858.899918 0 1.677625.154667 2.344231.475048.666606.309335 1.222111.740193 1.666515 1.292575.444405.552382.766597 1.193145.9888 1.92229.222202.729145.333303 1.513527.333303 2.3421 0 .762288-.099991 1.50248-.299973 2.20953-.199982.718096-.499955 1.347812-.899918 1.900194-.399964.552383-.911029.98324-1.533194 1.31467-.622166.33143-1.344323.497144-2.18869.497144-.366634 0-.733267-.033143-1.0999-.099429-.366634-.066286-.722157-.176762-1.05546-.320381-.333303-.14362-.655496-.33143-.933249-.56343-.288863-.232-.522175-.497144-.722157-.79543h-.04444v5.656393h-2.510883V15.38968zm8.77698 5.67849c0-.508193-.06666-1.005337-.199981-1.491433-.133321-.486096-.333303-.905907-.599946-1.281527-.266642-.37562-.599945-.673906-.988799-.894859-.399963-.220953-.855478-.342477-1.366542-.342477-1.05546 0-1.855387.364572-2.388672 1.093717-.533285.729144-.799928 1.701337-.799928 2.916578 0 .574478.066661 1.104764.211092 1.59086.144432.486097.344414.905908.633276 1.259432.277753.353525.611056.629716.99991.828574.388853.209905.844367.309334 1.355432.309334.577725 0 1.05546-.121524 1.455423-.353525.399964-.232.722157-.541335.97769-.905907.255531-.37562.444403-.79543.555504-1.270479.099991-.475049.155542-.961145.155542-1.458289zm4.432931-9.99812h2.510883v2.364197h-2.510883V11.07005zm0 4.31963h2.510883v11.334883h-2.510883V15.389679zm4.755124-4.31963h2.510883v15.654513h-2.510883V11.07005zm10.210184 15.963847c-.911029 0-1.722066-.154667-2.433113-.452953-.711046-.298287-1.310992-.718097-1.810946-1.237337-.488845-.530287-.866588-1.160002-1.12212-1.889147-.255533-.729144-.388854-1.535622-.388854-2.408386 0-.861716.133321-1.657147.388853-2.386291.255533-.729145.633276-1.35886 1.12212-1.889148.488845-.530287 1.0999-.93905 1.810947-1.237336.711047-.298286 1.522084-.452953 2.433113-.452953.911028 0 1.722066.154667 2.433112.452953.711047.298287 1.310992.718097 1.810947 1.237336.488844.530287.866588 1.160003 1.12212 1.889148.255532.729144.388854 1.524575.388854 2.38629 0 .872765-.133322 1.679243-.388854 2.408387-.255532.729145-.633276 1.35886-1.12212 1.889147-.488845.530287-1.0999.93905-1.810947 1.237337-.711046.298286-1.522084.452953-2.433112.452953zm0-1.977528c.555505 0 1.04435-.121524 1.455423-.353525.411074-.232.744377-.541335 1.01102-.916954.266642-.37562.455513-.806478.588835-1.281527.12221-.475049.188872-.961145.188872-1.45829 0-.486096-.066661-.961144-.188872-1.44724-.122211-.486097-.322193-.905907-.588836-1.281527-.266642-.37562-.599945-.673907-1.011019-.905907-.411074-.232-.899918-.353525-1.455423-.353525-.555505 0-1.04435.121524-1.455424.353525-.411073.232-.744376.541334-1.011019.905907-.266642.37562-.455514.79543-.588835 1.281526-.122211.486097-.188872.961145-.188872 1.447242 0 .497144.06666.98324.188872 1.458289.12221.475049.322193.905907.588835 1.281527.266643.37562.599946.684954 1.01102.916954.411073.243048.899918.353525 1.455423.353525zm6.4883-9.66669h1.899827v-3.402674h2.510883v3.402675h2.26646v1.867052h-2.26646v6.054109c0 .265143.01111.486096.03333.684954.02222.18781.07777.353524.155541.486096.077771.132572.199982.232.366634.298287.166651.066285.377743.099428.666606.099428.177762 0 .355523 0 .533285-.011047.177762-.011048.355523-.033143.533285-.077334v1.933338c-.277753.033143-.555505.055238-.811038.088381-.266642.033143-.533285.04419-.811037.04419-.666606 0-1.199891-.066285-1.599855-.18781-.399963-.121523-.722156-.309333-.944358-.552381-.233313-.243049-.377744-.541335-.466625-.905907-.07777-.364573-.133321-.784383-.144431-1.248384v-6.683825h-1.899827v-1.889147h-.02222z"
                fill="currentColor"
              />
              <path
                class="tp-logo__star"
                fill="#00B67A"
                d="M30.141707 11.07005H18.63164L15.076408.177071l-3.566342 10.892977L0 11.059002l9.321376 6.739063-3.566343 10.88193 9.321375-6.728016 9.310266 6.728016-3.555233-10.88193 9.310266-6.728016z"
              />
              <path
                class="tp-logo__star-notch"
                fill="#005128"
                d="M21.631369 20.26169l-.799928-2.463625-5.755033 4.153914z"
              />
            </svg>
          </div>
        </UButton>
        <div
          id="tp-widget-reviews-filter-label"
          class="tp-widget-reviews-filter-label pt-6"
        >
          <h3 class="text-xl">
            Showing our 3, 4 &amp; 5 star reviews
          </h3>
          <p class="text-xs">
            Some of the Reviews shown here are truncated. View the full reviews on <ULink
              class="underline"
              to="https://www.trustpilot.com/review/breakoutprop.com?utm_medium=trustbox&utm_source=Grid"
            >TrustPilot</ULink>
          </p>
        </div>
      </div>

      <div
        id="tp-widget-reviews-grid"
        class="tp-widget-reviews-grid"
      >
        <div
          id="wrapper-reviews"
          class="wrapper-reviews mt-12"
        >
          <ul class="tp-widget-reviews-list flex">
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-wcfffmh93g"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Joe,</span>
                <span class="tp-widget-review__date date secondary-text">11 hours ago</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Breakout has no competition in the prop firm space.
              </div>
              <div
                id="review-text-cdudljor6"
                class="text false"
              >
                <span lang="en">Breakout is legitimately head and shoulders above any other prop firm, crypto, tradfi, doesnt matter. It's not a comparison. It's almost not worth looking for another firm at all.<br>
                  <br>The payouts are faster than anyone, no hoops to jump through, no random denials and bans for being too profitable like a bunch of other firms. I've been banned by 3 other firms for making too much money with no explanation.<br>
                  <br>Meanwhile Breakout has approved every single one of my 5+ figure payout requests (like 40k one day total lol) instantly no questions asked. <br>
                  <br>Literally no competition in the space.</span>
              </div>
              <button
                class="read-more false"
                aria-expanded="false"
                aria-controls="review-text-cdudljor6"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-e6aw1lojxe"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Thai Quang,</span>
                <span class="tp-widget-review__date date secondary-text">July 6</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Absolutely amazing experience
              </div>
              <div
                id="review-text-2wlsm0vqt"
                class="text showall"
              >
                <span lang="en">Absolutely amazing experience, from eval to payout. I am still a bit in disbelief how good the service is. Its crazy</span>
              </div>
              <button
                class="read-more read-more--hide"
                aria-expanded="false"
                aria-controls="review-text-2wlsm0vqt"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-0yqkm45y0ylk"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Deeeexz,</span>
                <span class="tp-widget-review__date date secondary-text">July 4</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Fastest and Best
              </div>
              <div
                id="review-text-s2lkkb1dl"
                class="text showall"
              >
                <span lang="en">Team Breakout! Fastest and Best.</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Deeeexz,<br>
                  <br>Team Breakout salutes you! Being the fastest and the best is the goal every single day, and we're glad it's landing that way.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-s2lkkb1dl"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-9666glb2gi5"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">samrat krishna,</span>
                <span class="tp-widget-review__date date secondary-text">July 3</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Breakout has no hidden rules
              </div>
              <div
                id="review-text-gl7eiii54"
                class="text showall"
              >
                <span lang="en">Breakout has no hidden rules. Payout will be approved and processed within 12-24 hours</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Samrat,<br>
                  <br>Appreciate this. Keeping things straightforward with no fine-print surprises is core to how Breakout operates, and fast payout turnarounds are part of that same promise. Glad it's delivering for you.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-gl7eiii54"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-4ri17hrv3nt"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Eren,</span>
                <span class="tp-widget-review__date date secondary-text">July 2</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Fastest payouts
              </div>
              <div
                id="review-text-gukved0ut"
                class="text showall"
              >
                <span lang="en">Fastest payouts, no denies, no bs</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Eren,<br>
                  <br>This is the kind of feedback that fires us up. Getting traders paid fast, with none of the friction, is what Breakout is built for.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-gukved0ut"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-levwg49moxe"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Philip,</span>
                <span class="tp-widget-review__date date secondary-text">July 1</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Best platform for funded accounts
              </div>
              <div
                id="review-text-9oyr8hdmr"
                class="text showall"
              >
                <span lang="en">Amazing gui, great customer service had a problem with KYC and they had it fixed within a few hours. Highly recommend </span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Philip,<br>
                  <br>Love this. A clean interface backed by support that moves fast is exactly the experience we want every Breakout trader to have, so hearing your KYC issue was fixed in hours is great to read. Thanks for recommending us!<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-9oyr8hdmr"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--4">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-sv3rrlcglk"
                            lang="en-US"
                          >4 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Ejaz,</span>
                <span class="tp-widget-review__date date secondary-text">June 28</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Best support and fast help
              </div>
              <div
                id="review-text-jaldmx66b"
                class="text showall"
              >
                <span lang="en">Best support and fast help. Smooth trade executions. Got my first payout within 12 hours</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Ejaz,<br>
                  <br>Appreciate the feedback. Fast, helpful support paired with clean execution is what we aim for at Breakout, and a sub-12-hour first payout is the kind of turnaround we like to see. We'll keep pushing to earn that fifth star.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-jaldmx66b"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-syjam8a3e3o"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Chris Morales,</span>
                <span class="tp-widget-review__date date secondary-text">June 26</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                It’s good
              </div>
              <div
                id="review-text-03r1z2j5b"
                class="text showall"
              >
                <span lang="en">Amazing got all payouts </span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Chris,<br>
                  <br>Love hearing it. Making sure traders actually get paid, reliably, is the heart of Breakout, and we're glad your experience backs that up.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-03r1z2j5b"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-wgy44qjo6p"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Client,</span>
                <span class="tp-widget-review__date date secondary-text">June 26</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Great
              </div>
              <div
                id="review-text-98qygksxn"
                class="text showall"
              >
                <span lang="en">Fast payment</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi there,<br>
                  <br>Nothing beats a payout that moves quickly. Speed is something we prioritize at Breakout, so this is great to see.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-98qygksxn"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-dk5uvgke6u6"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">S',</span>
                <span class="tp-widget-review__date date secondary-text">June 25</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Payout in less than 2h!
              </div>
              <div
                id="review-text-ic4vrk2m2"
                class="text showall"
              >
                <span lang="en">Payout in less than 2h!</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi there,<br>
                  <br>Now that's the kind of turnaround we aim for. Quick, no-fuss payouts are a cornerstone of Breakout, so it's great to see it in action.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-ic4vrk2m2"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-22ae57xnd0xh"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Redirected review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 12"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M13.7056 4.07227L10.6915 1.04706C10.2986 0.65216 9.66093 0.651152 9.26704 1.04303C8.87214 1.43591 8.87113 2.0746 9.26402 2.46749L10.5656 3.77509L3.42415 3.76602H3.41407C1.96242 3.76602 1.15751 4.40169 0.738429 4.93561C0.255887 5.55012 0.0010157 6.38827 8.3031e-06 7.36041C-0.00301388 8.91482 0.819021 11.8151 2.40265 11.8161H2.40365C2.95974 11.8161 3.41105 11.3668 3.41206 10.8107C3.41206 10.3645 3.12293 9.98467 2.72098 9.85069C2.35429 9.40038 1.72568 7.60218 2.15281 6.48901C2.2868 6.14045 2.54268 5.78081 3.41407 5.78081H3.42012L10.5585 5.78988L9.25495 7.0874C8.86005 7.48029 8.85905 8.11898 9.25193 8.51186C9.44837 8.70931 9.70727 8.80904 9.96617 8.80904C10.2231 8.80904 10.4799 8.71032 10.6764 8.51589L13.7046 5.49874H13.7056C14.1116 5.08369 14.0844 4.45206 13.7056 4.07227Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Redirected</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Tom Alary,</span>
                <span class="tp-widget-review__date date secondary-text">June 25</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Perfect
              </div>
              <div
                id="review-text-zyyp2zsuw"
                class="text showall"
              >
                <span lang="en">Perfect, available, lot of integrity, not the case in other prop firm companies. </span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Tom,<br>
                  <br>"Perfect" is a high bar, and we're grateful you'd use it. Running things with integrity is what Breakout is built on, so this is fantastic to read.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-zyyp2zsuw"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-cnenpwbicrp"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Bejera Alex,</span>
                <span class="tp-widget-review__date date secondary-text">June 24</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Might be the best crypto prop
              </div>
              <div
                id="review-text-22n023rrx"
                class="text false"
              >
                <span lang="en">Guys, this might be the best crypto prop. I don't want to rush into conclusion, but i just had my first payout, it was fast and with not problems. I hope my experience will be the same in the future also.<br>The platform interface is also easy to use. </span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Alex,<br>
                  <br>Love this. First impressions matter, and we're glad your first payout came through fast and clean. Consistency is a big deal at Breakout, so we're confident future ones will feel just the same. Here's to plenty more.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-22n023rrx"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-o2o7o6gctbt"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Melsi,</span>
                <span class="tp-widget-review__date date secondary-text">June 24</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                So far so good
              </div>
              <div
                id="review-text-2ph8te8lu"
                class="text false"
              >
                <span lang="en">So far so good. I had a problem at the start when I signed up. ( my fault) breakout team fixed it without stress. Evaluation was not as scary as I thought and the service &amp; payouts super prompt!  Feels great to be able to tell people that I’m now part of the breakout crew !! </span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Melsi,<br>
                  <br>Love this. No matter how the hiccup started, getting it resolved quickly is exactly what our team is there for. And hearing that the evaluation wasn't as intimidating as you feared, paired with prompt payouts, is the experience we want every Breakout trader to have. Proud to count you as part of the crew!<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-2ph8te8lu"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-boffjmuuxoq"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Volodymyr Legkyi,</span>
                <span class="tp-widget-review__date date secondary-text">June 24</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                This is the best prop firm.
              </div>
              <div
                id="review-text-pm55lvvxj"
                class="text false"
              >
                <span lang="en">1. Read rules + Follow them<br>2. Do not cheat<br>3. Get paid<br>
                  <br>This is the best prop firm.</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Volodymyr,<br>
                  <br>Can't argue with that formula. Follow the rules, trade straight, get paid, that's the whole loop at Breakout, and we work hard to make sure step three always comes through. Glad it's clicking for you.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-pm55lvvxj"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-qabp0s0uq7b"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Yhannibalt,</span>
                <span class="tp-widget-review__date date secondary-text">June 22</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Trust
              </div>
              <div
                id="review-text-5xxpgysdf"
                class="text showall"
              >
                <span lang="en">Basic, Trust and fast</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Yhannibalt,<br>
                  <br>Appreciate this. Earning your trust and keeping things quick is what Breakout is all about, so this is great to hear.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-5xxpgysdf"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-ap74xuqwlgq"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Dani Rodríguez Castellanos,</span>
                <span class="tp-widget-review__date date secondary-text">June 22</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Recommended
              </div>
              <div
                id="review-text-9902ba966"
                class="text showall"
              >
                <span lang="en">Recommended </span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Dani,<br>
                  <br>That one word says plenty, and we're grateful for it. Glad you'd recommend Breakout.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-9902ba966"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-1j9crvvz7o6"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">JS,</span>
                <span class="tp-widget-review__date date secondary-text">June 22</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                As advertised
              </div>
              <div
                id="review-text-rc3j5bkl7"
                class="text showall"
              >
                <span lang="en">As advertised</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi JS,<br>
                  <br>Appreciate this. No gimmicks, no fine-print surprises, just Breakout doing what it says. Happy trading!<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-rc3j5bkl7"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-t91h55qpe4g"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Akshit Anand,</span>
                <span class="tp-widget-review__date date secondary-text">June 18</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Great prop firm best in the market 100%…
              </div>
              <div
                id="review-text-ut72kj9o6"
                class="text showall"
              >
                <span lang="en">Great prop firm best in the market 100% payout rate <br>And best thing is the rules like literally no rules it's like your own capital </span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Akshit,<br>
                  <br>Love the enthusiasm! Keeping our rules minimal and trader-first is a big part of the Breakout approach, because we want the account to feel like your own capital, not a maze of restrictions. Glad that's coming through for you.<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-ut72kj9o6"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-ovixznmloxn"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Traderlaw,</span>
                <span class="tp-widget-review__date date secondary-text">June 18</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                Best on the market
              </div>
              <div
                id="review-text-2t75j0p4s"
                class="text showall"
              >
                <span lang="en">Best on the market</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Traderlaw,<br>
                  <br>That means a lot. We work hard to keep Breakout ahead of the pack, so it's great to know it shows. Happy trading!<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-2t75j0p4s"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
            <li class="tp-widget-review">
              <div class="tp-widget-stars">
                <div class="stars-and-verified-wrapper">
                  <div class="tp-widget-stars-wrapper">
                    <div class="tp-stars tp-stars--5">
                      <div>
                        <svg
                          role="img"
                          viewBox="0 0 251 46"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <title
                            id="starRating-sdjrui2qshg"
                            lang="en-US"
                          >5 out of 5 star rating on Trustpilot</title>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M0 46.330002h46.375586V0H0z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M39.533936 19.711433L13.230239 38.80065l3.838216-11.797827L7.02115 19.711433h12.418975l3.837417-11.798624 3.837418 11.798624h12.418975zM23.2785 31.510075l7.183595-1.509576 2.862114 8.800152L23.2785 31.510075z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h46.375587V0H51.248161z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M51.24816 46.330002h23.187793V0H51.248161z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M74.990978 31.32991L81.150908 30 84 39l-9.660206-7.202786L64.30279 39l3.895636-11.840666L58 19.841466h12.605577L74.499595 8l3.895637 11.841466H91L74.990978 31.329909z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M102.532209 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M142.066994 19.711433L115.763298 38.80065l3.838215-11.797827-10.047304-7.291391h12.418975l3.837418-11.798624 3.837417 11.798624h12.418975zM125.81156 31.510075l7.183595-1.509576 2.862113 8.800152-10.045708-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h46.375586V0h-46.375586z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M153.815458 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M193.348355 19.711433L167.045457 38.80065l3.837417-11.797827-10.047303-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418974zM177.09292 31.510075l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                          <g class="tp-star">
                            <path
                              class="tp-star__canvas"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h46.375587V0h-46.375587z"
                            />
                            <path
                              class="tp-star__canvas--half"
                              fill="#dcdce6"
                              d="M205.064416 46.330002h23.187793V0h-23.187793z"
                            />
                            <path
                              class="tp-star__shape"
                              d="M244.597022 19.711433l-26.3029 19.089218 3.837419-11.797827-10.047304-7.291391h12.418974l3.837418-11.798624 3.837418 11.798624h12.418975zm-16.255436 11.798642l7.183595-1.509576 2.862114 8.800152-10.045709-7.290576z"
                              fill="#FFF"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div class="tp-widget-review__source-wrapper">
                    <div class="tp-widget-review__source">
                      <div class="verification-label-wrapper">
                        <a
                          href="https://help.trustpilot.com/s/article/How-do-reviews-get-on-Trustpilot?language=en_US"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="verification-label-link"
                          aria-label="Verified review. Click to learn more about review types"
                        >
                          <div class="verification-label secondary-text">
                            <div class="label-icon">
                              <div
                                class=""
                                aria-hidden="true"
                              >
                                <div>
                                  <svg
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      fill-rule="evenodd"
                                      clip-rule="evenodd"
                                      d="M7 14C10.866 14 14 10.866 14 7C14 3.13401 10.866 0 7 0C3.13401 0 0 3.13401 0 7C0 10.866 3.13401 14 7 14ZM6.09217 7.81401L9.20311 4.7031C9.44874 4.45757 9.84688 4.45757 10.0923 4.7031C10.338 4.94864 10.338 5.34673 10.0923 5.59226L6.62009 9.06448C6.59573 9.10283 6.56682 9.13912 6.53333 9.17256C6.28787 9.41821 5.88965 9.41821 5.64402 9.17256L3.7059 7.11031C3.46046 6.86464 3.46046 6.46669 3.7059 6.22102C3.95154 5.97548 4.34968 5.97548 4.59512 6.22102L6.09217 7.81401Z"
                                      fill="currentColor"
                                    />
                                  </svg>

                                </div>
                              </div>
                            </div>
                            <div
                              class="label-text"
                              aria-hidden="true"
                            >Verified</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="date-and-user-info-wrapper">
                <span class="visually-hidden">Review by</span>
                <span class="tp-widget-review__user-name secondary-text">Ariel,</span>
                <span class="tp-widget-review__date date secondary-text">June 17</span>
              </div>
              <div
                class="header"
                lang="en"
              >
                payout less than 1 day
              </div>
              <div
                id="review-text-lbajrono1"
                class="text showall"
              >
                <span lang="en">payout less than 1 day, one of the best propfirm specially for cust support Byron really helpful. <br>fully recommended</span>
              </div>
              <div
                class="reply false"
              >
                <div
                  class="reply-icon"
                  aria-hidden="true"
                >
                  <div>
                    <svg
                      viewBox="0 0 12 9"
                    >
                      <path
                        d="M5.24040526 8.60770645c0 .40275007-.25576387.51300008-.57003092.24825004L.2361338 4.98520583C.0871841 4.86986375 0 4.69208677 0 4.50370575s.0871841-.366158.2361338-.48150008L4.67037434.14470501c.31501709-.26625004.57003092-.15450003.57003092.24825004V2.9992055h.75004069c2.86515541 0 5.31553833 2.3745004 5.91257072 4.93950083a4.3385348 4.3385348 0 0 1 .09375508.5782501c.02250123.20025004-.07500406.24450004-.21826184.10350002 0 0-.0405022-.036-.07500406-.07500001C10.18673699 7.00766398 8.14655579 6.09727666 5.98894586 5.995456h-.75004068l.00150008 2.61225045z"
                        fill="#008447"
                        fill-rule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
                <div class="header secondary-text">
                  <span class="sr-only">Reply from Breakout,</span>
                  <span
                    class="reply-from"
                    aria-hidden="true"
                  >Reply from Breakout</span>
                  <span class="date">3 days ago</span>
                </div>
                <div
                  class="reply__text very-small-screen-width false"
                  lang="en"
                >
                  Hi Ariel,<br>
                  <br>Great to hear the payout came through in under a day. Fast withdrawals and a support team that actually helps are core to what we're building at Breakout, and we'll be sure to pass your kind words along to Byron. Appreciate the recommendation!<br>
                  <br>Thanks for taking the time to leave a review!
                </div>
              </div>
              <button
                class="read-more false read-more--with-reply"
                aria-expanded="false"
                aria-controls="review-text-lbajrono1"
                type="button"
              >
                <span>Read more</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
