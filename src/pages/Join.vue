<script setup lang="ts">
import { reactive, ref, nextTick } from 'vue'
import Icon from '../components/AppIcon.vue'
import GardenArt from '../components/GardenArt.vue'
import SpamCheck from '../components/SpamCheck.vue'
import { submit, submissionsConfigured, setupMessage } from '../lib/supabase'
import { validateJoin } from '../../supabase/functions/_shared/validation'
const form = reactive({ nickname: '', introduction: '', special: '', message: '' }),
  website = ref(''),
  consent = ref(false),
  token = ref(''),
  busy = ref(false),
  error = ref(''),
  saved = ref(''),
  widgetKey = ref(0),
  success = ref<HTMLElement | null>(null)
async function send() {
  error.value = ''
  try {
    const data = validateJoin(form)
    if (!consent.value) throw new Error('Please agree to the little privacy note before sending.')
    if (!token.value) throw new Error('Please complete the security check.')
    busy.value = true
    const result = await submit('join', data, token.value, website.value)
    saved.value = result.id
    await nextTick()
    success.value?.focus()
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    busy.value = false
    token.value = ''
    widgetKey.value++
  }
}
</script>
<template>
  <div class="page-wrap inner-page">
    <section v-if="saved" ref="success" tabindex="-1" class="success-card">
      <Icon name="flower" :size="48" /><span class="eyebrow">A NEW LITTLE CONNECTION</span>
      <h1>You’re here, {{ form.nickname }}.<br />And that’s a lovely thing.</h1>
      <p>
        Your introduction has been saved privately for Kanhaiya to read. There’s no account to
        manage, no mailing list, and nothing you need to do next. Just make yourself at home.
      </p>
      <p class="handwritten">one more person, a little more wonder. ♡</p>
      <RouterLink to="/explore" class="button"
        >Let’s wander a little <Icon name="right" :size="17"
      /></RouterLink>
    </section>
    <template v-else
      ><header class="page-heading">
        <span class="eyebrow">STRANGERS ARE JUST FRIENDS WE HAVEN’T MET</span>
        <h1>There’s room for you here.</h1>
        <p>
          You don’t need a grand story or the perfect words. A small hello is a wonderful place to
          start.
        </p>
        <span class="handwritten">pull up a chair. the chai is almost ready.</span>
      </header>
      <div v-if="!submissionsConfigured" class="feature-note" role="status">
        <Icon name="sprout" :size="20" /><span
          >{{ setupMessage }} Setup instructions are in the project’s <code>README.md</code>.</span
        >
      </div>
      <div class="form-layout">
        <form class="paper-form" @submit.prevent="send">
          <div class="field">
            <label for="join-name">What should I call you? <span>required</span></label
            ><input
              id="join-name"
              v-model="form.nickname"
              autocomplete="nickname"
              placeholder="A name, a nickname, a little alias…"
              required
              minlength="2"
              maxlength="50"
            />
          </div>
          <div class="field">
            <label for="join-intro">A little introduction <span>required</span></label
            ><textarea
              id="join-intro"
              v-model="form.introduction"
              placeholder="Who’s the human behind this hello?"
              required
              minlength="10"
              maxlength="1000"
              rows="3"
            />
          </div>
          <div class="field">
            <label for="join-special">What makes your world special? <span>required</span></label
            ><textarea
              id="join-special"
              v-model="form.special"
              placeholder="The things you love, dream about, or notice…"
              required
              minlength="10"
              maxlength="1000"
              rows="3"
            />
          </div>
          <div class="field">
            <label for="join-message"
              >Anything else you’d like to say? <span>optional · private</span></label
            ><textarea
              id="join-message"
              v-model="form.message"
              placeholder="A thought, a wish, or simply a little hello."
              maxlength="1000"
              rows="3"
            />
          </div>
          <div class="honeypot" aria-hidden="true">
            <label for="join-website">Leave this blank</label
            ><input id="join-website" v-model="website" tabindex="-1" autocomplete="off" />
          </div>
          <label class="consent"
            ><input v-model="consent" type="checkbox" required /><span
              >I’m happy for Kanhaiya to store and read this introduction privately. It won’t be
              published or added to a mailing list. Please don’t include sensitive
              information.</span
            ></label
          ><SpamCheck v-if="submissionsConfigured" :key="widgetKey" @token="token = $event" />
          <div v-if="error" class="form-message" role="alert">{{ error }}</div>
          <button type="submit" class="button" :disabled="busy || !submissionsConfigured">
            {{ busy ? 'Sending your little hello…' : 'Send a little hello'
            }}<Icon :name="busy ? 'cloud' : 'send'" :size="16" />
          </button>
          <p class="privacy-note">
            This is a personal introduction, not account registration. You stay in control of what
            you share.
          </p>
        </form>
        <aside class="form-aside">
          <GardenArt />
          <h2>You don’t have to be extraordinary to belong.</h2>
          <p>
            Dreamers, quiet thinkers, curious minds, people having a very ordinary Tuesday. This
            little universe is better with all kinds of humans in it.
          </p>
          <p>
            Want to leave a public piece of your imagination instead?
            <RouterLink to="/explore/new" class="text-link"
              >Create a little world <Icon name="arrow" :size="13"
            /></RouterLink>
          </p>
          <span class="handwritten">come as you are. really.</span>
        </aside>
      </div></template
    >
  </div>
</template>
