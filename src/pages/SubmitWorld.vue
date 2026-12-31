<script setup lang="ts">
import { reactive, ref, onBeforeUnmount, nextTick } from 'vue'
import { moods } from '../content/worlds'
import { submit, submissionsConfigured, setupMessage } from '../lib/supabase'
import { validateWorld, validateImage } from '../../supabase/functions/_shared/validation'
import SpamCheck from '../components/SpamCheck.vue'
import GardenArt from '../components/GardenArt.vue'
import Icon from '../components/AppIcon.vue'
const form = reactive({ name: '', nickname: '', description: '', mood: 'Peaceful', story: '' }),
  website = ref(''),
  consent = ref(false),
  token = ref(''),
  busy = ref(false),
  error = ref(''),
  saved = ref(''),
  file = ref<File | null>(null),
  preview = ref(''),
  widgetKey = ref(0),
  success = ref<HTMLElement | null>(null)
function chooseFile(e: Event) {
  error.value = ''
  file.value = null
  if (preview.value) URL.revokeObjectURL(preview.value)
  preview.value = ''
  const input = e.target as HTMLInputElement
  const chosen = input.files?.[0]
  if (!chosen) return
  try {
    validateImage(chosen.type, chosen.size)
    file.value = chosen
    preview.value = URL.createObjectURL(chosen)
  } catch (e) {
    error.value = (e as Error).message
    input.value = ''
  }
}
function readImage(image: File) {
  return new Promise<{ base64: string; type: string }>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () =>
      resolve({ base64: String(reader.result).split(',')[1]!, type: image.type })
    reader.onerror = () =>
      reject(new Error('We couldn’t read this illustration. Try choosing it again.'))
    reader.readAsDataURL(image)
  })
}
async function send() {
  error.value = ''
  try {
    const data = validateWorld(form)
    if (!consent.value) throw new Error('Please agree to the sharing note first.')
    if (!token.value) throw new Error('Please complete the security check.')
    busy.value = true
    const illustration = file.value ? await readImage(file.value) : undefined
    const result = await submit('world', data, token.value, website.value, illustration)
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
onBeforeUnmount(() => {
  if (preview.value) URL.revokeObjectURL(preview.value)
})
</script>
<template>
  <div class="page-wrap inner-page">
    <section v-if="saved" ref="success" tabindex="-1" class="success-card">
      <Icon name="sprout" :size="48" /><span class="eyebrow">A LITTLE SEED HAS BEEN PLANTED</span>
      <h1>{{ form.name }} is taking root.</h1>
      <p>
        Your world has been saved and is waiting for Kanhaiya’s review. It isn’t public yet. Once
        approved, it will appear in Explore Worlds.
      </p>
      <p class="privacy-note">
        Your submission reference: <code>{{ saved }}</code>
      </p>
      <p class="handwritten">good things deserve a little care. ♡</p>
      <RouterLink to="/explore" class="button"
        >Visit the other worlds <Icon name="right" :size="17"
      /></RouterLink>
    </section>
    <template v-else
      ><RouterLink to="/explore" class="text-link back-link"
        ><Icon name="back" :size="16" /> Back to the little planets</RouterLink
      >
      <header class="page-heading">
        <span class="eyebrow">A BLANK PAGE FOR YOUR IMAGINATION</span>
        <h1>What if your world was real?</h1>
        <p>
          A floating bookshop. A forest that remembers. A place where Tuesdays smell like rain.<br />Tell
          us about somewhere only you could dream up.
        </p>
      </header>
      <div v-if="!submissionsConfigured" class="feature-note" role="status">
        <Icon name="sprout" :size="20" /><span
          >{{ setupMessage }} See <code>README.md</code> for the setup guide.</span
        >
      </div>
      <div class="form-layout">
        <form class="paper-form" @submit.prevent="send">
          <div class="field">
            <label for="world-name">Your world’s name <span>required</span></label
            ><input
              id="world-name"
              v-model="form.name"
              placeholder="Give your little universe a name"
              required
              minlength="3"
              maxlength="80"
            />
          </div>
          <div class="field">
            <label for="creator">Your nickname <span>shown publicly · required</span></label
            ><input
              id="creator"
              v-model="form.nickname"
              autocomplete="nickname"
              placeholder="The dreamer behind this world"
              required
              minlength="2"
              maxlength="50"
            />
          </div>
          <div class="field">
            <label for="description">A glimpse through the door <span>required</span></label
            ><textarea
              id="description"
              v-model="form.description"
              placeholder="Describe your world in a sentence or two…"
              required
              minlength="15"
              maxlength="200"
              rows="2"
            /><small>{{ form.description.length }} / 200 characters</small>
          </div>
          <div class="field">
            <label for="mood">What does it feel like?</label
            ><select id="mood" v-model="form.mood" required>
              <option v-for="mood in moods" :key="mood">{{ mood }}</option>
            </select>
          </div>
          <div class="field">
            <label for="story">Tell us a little story <span>required</span></label
            ><textarea
              id="story"
              v-model="form.story"
              placeholder="What happens here? What would a visitor find? Let your imagination wander…"
              required
              minlength="50"
              maxlength="5000"
              rows="7"
            /><small>{{ form.story.length }} / 5000 characters · at least 50</small>
          </div>
          <div class="field">
            <label for="illustration">A picture from your world <span>optional</span></label
            ><input
              id="illustration"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              @change="chooseFile"
            /><small
              >Your own artwork or an image you have permission to share. PNG, JPEG, or WebP, up to
              2 MB. Without an upload, a little garden illustration will welcome visitors.</small
            ><img
              v-if="preview"
              :src="preview"
              alt="Your illustration preview"
              class="upload-preview"
            />
          </div>
          <div class="honeypot" aria-hidden="true">
            <label for="world-website">Leave this blank</label
            ><input id="world-website" v-model="website" autocomplete="off" tabindex="-1" />
          </div>
          <label class="consent"
            ><input v-model="consent" type="checkbox" required /><span
              >I created this story and have permission to share the illustration. I understand my
              nickname, world, and story will be public after review. No personal details, hate,
              spam, or unsafe content, please.</span
            ></label
          ><SpamCheck v-if="submissionsConfigured" :key="widgetKey" @token="token = $event" />
          <div v-if="error" role="alert" class="form-message">{{ error }}</div>
          <button class="button" type="submit" :disabled="busy || !submissionsConfigured">
            {{ busy ? 'Planting your little world…' : 'Send my world for review'
            }}<Icon :name="busy ? 'cloud' : 'sprout'" :size="17" />
          </button>
          <p class="privacy-note">
            Every world is reviewed before publishing. Your upload stays private until the world is
            approved. We don’t publish submissions automatically.
          </p>
        </form>
        <aside class="form-aside">
          <GardenArt variant="peach" />
          <h2>It doesn’t have to be perfect.<br />Just a little bit you.</h2>
          <p>
            Give your world a feeling, a small detail, a place to sit. The best worlds aren’t always
            the biggest. They’re the ones that make us feel something.
          </p>
          <p>
            All submissions are read with care. We keep this little corner peaceful by reviewing
            every world before opening its doors.
          </p>
          <span class="handwritten">let’s make a little magic.</span>
        </aside>
      </div></template
    >
  </div>
</template>
