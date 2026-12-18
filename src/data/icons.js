import logoMain128 from '../assets/icons/128/logo-main.png';
import logoMain512 from '../assets/icons/512/logo-main.png';
import logoMark128 from '../assets/icons/128/logo-mark.png';
import logoMark512 from '../assets/icons/512/logo-mark.png';
import logoOnNavy128 from '../assets/icons/128/logo-on-navy.png';
import logoOnNavy512 from '../assets/icons/512/logo-on-navy.png';
import logoOnOrange128 from '../assets/icons/128/logo-on-orange.png';
import logoOnOrange512 from '../assets/icons/512/logo-on-orange.png';
import faviconSource128 from '../assets/icons/128/favicon-source.png';
import faviconSource512 from '../assets/icons/512/favicon-source.png';
import decorArcs128 from '../assets/icons/128/decor-arcs.png';
import decorArcs512 from '../assets/icons/512/decor-arcs.png';

import email128 from '../assets/icons/128/icon-email.png';
import email512 from '../assets/icons/512/icon-email.png';
import phone128 from '../assets/icons/128/icon-phone.png';
import phone512 from '../assets/icons/512/icon-phone.png';
import location128 from '../assets/icons/128/icon-location.png';
import location512 from '../assets/icons/512/icon-location.png';
import user128 from '../assets/icons/128/icon-user.png';
import user512 from '../assets/icons/512/icon-user.png';
import calendar128 from '../assets/icons/128/icon-calendar.png';
import calendar512 from '../assets/icons/512/icon-calendar.png';
import download128 from '../assets/icons/128/icon-download.png';
import download512 from '../assets/icons/512/icon-download.png';

import graduation128 from '../assets/icons/128/icon-graduation.png';
import graduation512 from '../assets/icons/512/icon-graduation.png';
import school128 from '../assets/icons/128/icon-school.png';
import school512 from '../assets/icons/512/icon-school.png';
import book128 from '../assets/icons/128/icon-book.png';
import book512 from '../assets/icons/512/icon-book.png';
import certificate128 from '../assets/icons/128/icon-certificate.png';
import certificate512 from '../assets/icons/512/icon-certificate.png';
import trophy128 from '../assets/icons/128/icon-trophy.png';
import trophy512 from '../assets/icons/512/icon-trophy.png';
import medal128 from '../assets/icons/128/icon-medal.png';
import medal512 from '../assets/icons/512/icon-medal.png';

import code128 from '../assets/icons/128/icon-code.png';
import code512 from '../assets/icons/512/icon-code.png';
import laptop128 from '../assets/icons/128/icon-laptop.png';
import laptop512 from '../assets/icons/512/icon-laptop.png';
import crossPlatform128 from '../assets/icons/128/icon-cross-platform.png';
import crossPlatform512 from '../assets/icons/512/icon-cross-platform.png';
import lightbulb128 from '../assets/icons/128/icon-lightbulb.png';
import lightbulb512 from '../assets/icons/512/icon-lightbulb.png';
import gear128 from '../assets/icons/128/icon-gear.png';
import gear512 from '../assets/icons/512/icon-gear.png';
import git128 from '../assets/icons/128/icon-git.png';
import git512 from '../assets/icons/512/icon-git.png';

import microphone128 from '../assets/icons/128/icon-microphone.png';
import microphone512 from '../assets/icons/512/icon-microphone.png';
import gamepad128 from '../assets/icons/128/icon-gamepad.png';
import gamepad512 from '../assets/icons/512/icon-gamepad.png';
import xp128 from '../assets/icons/128/icon-xp.png';
import xp512 from '../assets/icons/512/icon-xp.png';
import progressChart128 from '../assets/icons/128/icon-progress-chart.png';
import progressChart512 from '../assets/icons/512/icon-progress-chart.png';
import briefcase128 from '../assets/icons/128/icon-briefcase.png';
import briefcase512 from '../assets/icons/512/icon-briefcase.png';
import externalLink128 from '../assets/icons/128/icon-external-link.png';
import externalLink512 from '../assets/icons/512/icon-external-link.png';

export const icons = {
  'logo-main': { sm: logoMain128, lg: logoMain512 },
  'logo-mark': { sm: logoMark128, lg: logoMark512 },
  'logo-on-navy': { sm: logoOnNavy128, lg: logoOnNavy512 },
  'logo-on-orange': { sm: logoOnOrange128, lg: logoOnOrange512 },
  'favicon-source': { sm: faviconSource128, lg: faviconSource512 },
  'decor-arcs': { sm: decorArcs128, lg: decorArcs512 },

  email: { sm: email128, lg: email512 },
  phone: { sm: phone128, lg: phone512 },
  location: { sm: location128, lg: location512 },
  user: { sm: user128, lg: user512 },
  calendar: { sm: calendar128, lg: calendar512 },
  download: { sm: download128, lg: download512 },

  graduation: { sm: graduation128, lg: graduation512 },
  school: { sm: school128, lg: school512 },
  book: { sm: book128, lg: book512 },
  certificate: { sm: certificate128, lg: certificate512 },
  trophy: { sm: trophy128, lg: trophy512 },
  medal: { sm: medal128, lg: medal512 },

  code: { sm: code128, lg: code512 },
  laptop: { sm: laptop128, lg: laptop512 },
  'cross-platform': { sm: crossPlatform128, lg: crossPlatform512 },
  lightbulb: { sm: lightbulb128, lg: lightbulb512 },
  gear: { sm: gear128, lg: gear512 },
  git: { sm: git128, lg: git512 },

  microphone: { sm: microphone128, lg: microphone512 },
  gamepad: { sm: gamepad128, lg: gamepad512 },
  xp: { sm: xp128, lg: xp512 },
  'progress-chart': { sm: progressChart128, lg: progressChart512 },
  briefcase: { sm: briefcase128, lg: briefcase512 },
  'external-link': { sm: externalLink128, lg: externalLink512 },
};

export function resolveIconKey(name) {
  if (!name) return null;
  if (icons[name]) return name;
  const stripped = name.replace(/^icon-/, '');
  if (icons[stripped]) return stripped;
  const kebab = stripped.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  return icons[kebab] ? kebab : null;
}
