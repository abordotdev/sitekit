import ClassicLayout from './classic/Layout.astro'
import CodeStudioLayout from './code-studio/Layout.astro'
import CodeStudioReferenceLayout from './code-studio-reference/Layout.astro'
import WindowLayout from './window/Layout.astro'
import SocialLabLayout from './social-lab/Layout.astro'
import AtelierLayout from './atelier/Layout.astro'
import AuraLayout from './aura/Layout.astro'

import CodeStudioHome from './code-studio/Index.astro'
import CodeStudioReferenceHome from './code-studio-reference/Index.astro'
import WindowHome from './window/Index.astro'
import SocialLabHome from './social-lab/Index.astro'
import AtelierHome from './atelier/Index.astro'
import AuraHome from './aura/Index.astro'

import CodeStudioOffer from './code-studio/Offer.astro'
import WindowOffer from './window/Offer.astro'
import SocialLabOffer from './social-lab/Offer.astro'
import AtelierOffer from './atelier/Offer.astro'
import AuraOffer from './aura/Offer.astro'

import CodeStudioAbout from './code-studio/About.astro'
import WindowAbout from './window/About.astro'
import SocialLabAbout from './social-lab/About.astro'
import AtelierAbout from './atelier/About.astro'
import AuraAbout from './aura/About.astro'

import CodeStudioContact from './code-studio/Contact.astro'
import WindowContact from './window/Contact.astro'
import SocialLabContact from './social-lab/Contact.astro'
import AtelierContact from './atelier/Contact.astro'
import AuraContact from './aura/Contact.astro'

import CodeStudioWork from './code-studio/Work.astro'
import WindowProducts from './window/Products.astro'
import SocialLabCampaigns from './social-lab/Campaigns.astro'
import AtelierWork from './atelier/Work.astro'
import AuraWork from './aura/Work.astro'

import WindowGallery from './window/Gallery.astro'

export const layouts = {
  classic: ClassicLayout,
  'code-studio': CodeStudioLayout,
  'code-studio-reference': CodeStudioReferenceLayout,
  window: WindowLayout,
  'social-lab': SocialLabLayout,
  atelier: AtelierLayout,
  aura: AuraLayout,
}

export const views = {
  home: {
    'code-studio': CodeStudioHome,
    'code-studio-reference': CodeStudioReferenceHome,
    window: WindowHome,
    'social-lab': SocialLabHome,
    atelier: AtelierHome,
    aura: AuraHome,
  },
  offer: {
    'code-studio': CodeStudioOffer,
    window: WindowOffer,
    'social-lab': SocialLabOffer,
    atelier: AtelierOffer,
    aura: AuraOffer,
  },
  about: {
    'code-studio': CodeStudioAbout,
    window: WindowAbout,
    'social-lab': SocialLabAbout,
    atelier: AtelierAbout,
    aura: AuraAbout,
  },
  contact: {
    'code-studio': CodeStudioContact,
    window: WindowContact,
    'social-lab': SocialLabContact,
    atelier: AtelierContact,
    aura: AuraContact,
  },
  specialty: {
    'code-studio': CodeStudioWork,
    window: WindowProducts,
    'social-lab': SocialLabCampaigns,
    atelier: AtelierWork,
    aura: AuraWork,
  },
  gallery: {
    window: WindowGallery,
  },
}

export function pickLayout(template) {
  return layouts[template] ?? layouts.classic
}

export function pickView(page, template) {
  return views[page]?.[template] ?? null
}
