<template>
  <div ref="homepageRef" class="homepage" @click="playColor">
    <header class="header">
        <img class="logo" src="./assets/icons/logo.webp" @mouseenter="playSounds('./sounds/bubble.wav')" alt="">
        <div class="menu">
          <button
            v-for="(label, sectionId) in text.navigation"
            :key="sectionId"
            class="mybutton link"
            @click="scrollToSection(sectionId)"
          >{{ label }}</button>
        </div>
        <box-icon
          class="menu-icon"
          :name="menuActive ? 'x' : 'menu'"
          size="40px"
          :color="themeClass === 'themeLight' ? 'black' : 'white'"
          @click="changeMenuState"
        ></box-icon>
    </header>

    <AboutPage id="about" :themeClass="themeClass"></AboutPage>
    <EducationPage id="education"></EducationPage>
    <PublicationPage id="publication"></PublicationPage>
    <HonorPage id="honor"></HonorPage>

    <!-- 主题切换button -->
    <div class="theme-button" @click="changeTheme">
      <box-icon :name="themeClass === 'themeLight' ? 'sun' : 'moon'"
                size="35px"
                :color="themeClass === 'themeLight' ? 'black' : 'white'"></box-icon>
    </div>

    <!-- 语言切换button -->
    <div class="language-button" @click="changeLanguage">
      {{ locale === 'CN' ? '中' : 'EN' }}
    </div>

    <!-- 移动端menu -->
    <div v-if="menuActive" class="drawer">
      <div class="profile">
        <svg class="blob" viewBox="0 0 479 467" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
          <mask id="mask-mobile" mask-type="alpha">
            <path d="M9.19024 145.964C34.0253 76.5814 114.865 54.7299 184.111 29.4823C245.804 6.98884 311.86 -14.9503 370.735 14.143C431.207 44.026 467.948 107.508 477.191 174.311C485.897 237.229 454.931 294.377 416.506 344.954C373.74 401.245 326.068 462.801 255.442 466.189C179.416 469.835 111.552 422.137 65.1576 361.805C17.4835 299.81 -17.1617 219.583 9.19024 145.964Z"/>
          </mask>
          <g mask="url(#mask-mobile)">
            <path d="M9.19024 145.964C34.0253 76.5814 114.865 54.7299 184.111 29.4823C245.804 6.98884 311.86 -14.9503 370.735 14.143C431.207 44.026 467.948 107.508 477.191 174.311C485.897 237.229 454.931 294.377 416.506 344.954C373.74 401.245 326.068 462.801 255.442 466.189C179.416 469.835 111.552 422.137 65.1576 361.805C17.4835 299.81 -17.1617 219.583 9.19024 145.964Z"/>
            <image
              class="image"
              x="0"
              y="0"
              width="479"
              height="467"
              preserveAspectRatio="xMidYMid slice"
              :href="mobilePhotoUrl"
            />
          </g>
        </svg>
      </div>
      <div class="menu-mobile">
        <button
          v-for="(label, sectionId) in text.navigation"
          :key="sectionId"
          class="mybutton link"
          @click="scrollToSection(sectionId)"
        >{{ label }}</button>
      </div>
      <div class="menu-controls">
        <button class="mybutton control-btn" @click="changeTheme">
          <box-icon :name="themeClass === 'themeLight' ? 'sun' : 'moon'"
                    size="20px"
                    :color="themeClass === 'themeLight' ? 'black' : 'white'"></box-icon>
        </button>
        <button class="mybutton control-btn" @click="changeLanguage">
          <span class="control-badge">{{ locale === 'CN' ? '中' : 'EN' }}</span>
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
  import { computed, nextTick, onMounted, ref } from 'vue';
  import { storeToRefs } from 'pinia';
  import AboutPage from './components/AboutPage.vue';
  import EducationPage from './components/EducationPage.vue';
  import PublicationPage from './components/PublicationPage.vue';
  import HonorPage from './components/HonorPage.vue';
  import { playSounds } from './utils/utils';
  import { useLanguageStore } from './stores/language'
  import { useRevealLayoutRefresh, useScrollReveal } from '@/composables/useScrollReveal';
  import './utils/click-colorful.js';
  import lightPhoto from '@/assets/images/light-photo.webp';
  import darkPhoto from '@/assets/images/dark-photo.webp';

  const homepageRef = ref(null);
  const { reveal: revealHomepage } = useScrollReveal(homepageRef, [
    {
      selector: '.menu .link',
      options: {
        origin: 'top',
        interval: 200,
        reset: false,
      },
    },
  ]);
  useRevealLayoutRefresh(homepageRef);

  // 点击跳转到对应组件位置
  const scrollToSection = (sectionId) => {

    if (window.innerWidth <= 1000) {
      changeMenuState();
    }

    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }

  // 鼠标点击特效
  const playColor = (e) => {
    const color = new window.colorBall();
    color.fly(e.clientX, e.clientY);
  }

  // 移动端折叠menu
  const menuActive = ref(false);
  const changeMenuState = ()=>{
    menuActive.value = !menuActive.value;
    document.body.style.overflow = menuActive.value ? 'hidden' : '';

    nextTick(() => {
      revealHomepage([
        {
          selector: '.drawer .profile',
          options: {
            origin: 'top',
            interval: 200,
            delay: 200,
            reset: false,
          },
        },
        {
          selector: '.drawer .menu-mobile .link',
          options: {
            origin: 'top',
            interval: 200,
            delay: 400,
            reset: false,
          },
        },
      ]);

      //调整menu位置
      const scrollTop = window.scrollY;
      const menu = document.querySelector('.drawer');
      if (menu) {
        menu.style.top = scrollTop + 80 + 'px';
      }
    });
  }

  // 主题切换模块
  const themeClass = ref(localStorage.getItem('themeClass') || 'themeLight');
  onMounted(() => {
    document.documentElement.classList.add('hide-scrollbar', themeClass.value);
  });
  const mobilePhotoUrl = computed(() =>
    themeClass.value === 'themeDark' ? darkPhoto : lightPhoto
  );
  const changeTheme = () => {
    const previousTheme = themeClass.value;
    const nextTheme = previousTheme === 'themeLight' ? 'themeDark' : 'themeLight';

    themeClass.value = nextTheme;
    localStorage.setItem('themeClass', nextTheme);
    document.documentElement.classList.replace(previousTheme, nextTheme);
    playSounds(nextTheme === 'themeLight' ? './sounds/light-on.mp3' : './sounds/light-off.mp3');
  }

  // 文字内容获取
  const languageStore = useLanguageStore();
  const { locale, text } = storeToRefs(languageStore);


  // 语言切换模块
  const changeLanguage = ()=>{
    languageStore.toggleLocale();
    playSounds("./sounds/bass.mp3");
  }

</script>

<style lang="less" scoped>
  .homepage{
    // height: 100vh;
    width: 100vw;
    background-color: @bg-color;
    .header{
      position: fixed;
      top: 0;
      left: 0;
      z-index: 10010;
      display: flex;
      justify-content: space-between;
      height: 80px;
      width: 100%;
      line-height: 80px;
      background-color: @bg-color;
      box-shadow: 0 1px 4px rgba(146, 161, 176, 0.15);
      .logo{
        width: 50px;
        height: 55px;
        margin: auto;
        margin-left: 8%;
        transition: transform 0.3s ease;
        &:hover{
          transform: rotate(360deg);
        }
      }
      .menu{
        display: flex;
        flex: 1;
        justify-content: flex-end;
        font-size: 20px;
        font-weight: 600;
        .link{
          position: relative;
          height: 65px;
          color: @text-color-1;
          margin-right: 40px;
          &::after{
            position: absolute;
            content: '';
            bottom: -2px;
            left: 50%;
            width: 0;
            height: 3px;
            background-color: @theme-color;
            transition: width 0.3s ease;
            transform: translateX(-50%);
          }
          &:hover::after {
            width: 100%;
          }
        }
        .link-active{
          border-bottom: 2px solid @theme-color;
        }
        margin-right: 8%;
      }
      .menu-icon{
        display: none;
        line-height: 110px;
        margin-right: 20px;
      }
    }
    .theme-button{
      position: fixed;
      display: flex;
      justify-content: center;
      align-items: center;
      right: 50px;
      bottom: 120px;
      height: 50px;
      width: 50px;
      border-radius: 10px;
      border: @text-color-2 solid 2px;
    }
    .language-button{
      position: fixed;
      display: flex;
      justify-content: center;
      align-items: center;
      right: 50px;
      bottom: 50px;
      height: 50px;
      width: 50px;
      border-radius: 10px;
      border: @text-color-2 solid 2px;
      font-size: 24px;
      color: @text-color-1;
      font-weight: 600;
    }
    .drawer{
      display: none;
    }
  }

  @media screen and (max-width: 1000px){
    .homepage{
      .header{
        .menu{
          display: none;
        }
        .menu-icon{
          display: block;
        }
      }
      .drawer{
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 50px;
        position: absolute;
        height: calc(100vh - 80px);
        width: 100%;
        left: 0;
        top: 80px;
        padding: 10px 0 18px;
        background-color: @bg-card;
        border-top: 1px solid @theme-border;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        overflow-y: auto;
        overflow-x: hidden;
        .profile{
          flex: 0 0 auto;
          height: auto;
          text-align: center;
          margin-top: 40px;
          .blob{
            width: min(240px, 60vw);
            display: block;
            margin: 0 auto;
            fill: @theme-color;
            margin-top: 0;
            .image{
              width: 100%;
              height: 100%;
            }
          }
        }
        .menu-mobile{
          flex: 0 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          gap: 30px;
          padding: 4px 0;
          font-size: 16px;
          font-weight: 600;
          .link{
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: min(340px, 86vw);
            height: 44px;
            border-radius: 999px;
            background: @bg-card;
            border: 1px solid @theme-border;
            box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
            color: @text-color-1;
          }
        }
        .menu-controls{
          width: min(340px, 86vw);
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-top: 4px;
          padding-bottom: 6px;
          .control-btn{
            display: inline-flex;
            align-items: center;
            justify-content: center;
            height: 44px;
            gap: 10px;
            width: 100%;
            border-radius: 999px;
            background: @bg-card;
            border: 1px solid @theme-border;
            box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
          }
          .control-badge{
            display: inline-flex;
            align-items: center;
            justify-content: center;
            color: @text-color-1;
            font-size: 16px;
            font-weight: 500;
          }
        }
      }
      .theme-button,
      .language-button{
        display: none;
      }
    }
  }

</style>
