<template>
  <div style="margin-bottom: 80px;">
    <h1>Hello!</h1>

    <div class="about-hero">
      <div class="paragraph">
        <div>
          I'm <strong>Abu Fadel Abas</strong>, a game designer with some games of experience who loves to create video games and compete.<br/>
          <br/>
          I'm also a Founder of <a href="https://www.instagram.com/gamitech_club/">Gamitech Club</a>, Game Development Club at State University Of Jakarta and I love discussing, designing and developing games in general.
        </div>

        <div style="margin-top: 20px;">I've worked on <router-link to="/game-projects">Games</router-link>, and took part in <router-link to="/other-projects">a few things</router-link> as well.</div>

        <div style="margin-top: 40px;">I'm currently working as a <strong>Game &amp; Puzzle Designer</strong> at <a href="https://www.overlyunderqualified.com/" target="_blank">OverlyUnderqualified</a>. Feel free to reach out at <a href="mailto:abufadelabas20@gmail.com">abufadelabas20@gmail.com</a> or <router-link to="/contact">through here</router-link>.</div>
      </div>

      <div class="photo">
        <img src="img/avatar.png" alt="Avatar of Abazuzy" />
      </div>
    </div>

  </div>
</template>

<style scoped>
.about-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 36px;
}

.paragraph {
  width: 100%;
  max-width: 640px;
}

.photo {
  flex-shrink: 0;
  text-align: center;
}

.photo img {
  max-width: 260px;
  width: 100%;
  height: auto;
  display: block;
}

@media only screen and (min-width: 768px){
  .about-hero {
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: 48px;
  }

  .paragraph {
    flex: 1;
    min-width: 0;
  }
}

</style>
