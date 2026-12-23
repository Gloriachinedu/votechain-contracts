// Copyright 2024 VoteChain Contributors
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";

const supportedLanguage = typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("en")
  ? "en"
  : "en";

const governanceCalendar = {
  title: "Governance Calendar",
  subtitle: "Plan around proposal deadlines, voting windows, and parameter-change activations.",
  timeZone: {
    label: "Time zone",
    select: "Select time zone",
    local: "Local time",
    utc: "UTC"
  },
  filters: {
    status: {
      label: "Proposal status",
      all: "All statuses",
      draft: "Draft",
      active: "Active",
      passed: "Passed",
      rejected: "Rejected",
      executed: "Executed",
      expired: "Expired"
    },
    eventType: {
      label: "Event type",
      all: "All event types",
      proposalCreated: "Proposal created",
      votingStart: "Voting start",
      votingEnd: "Voting end",
      parameterActivation: "Parameter activation"
    }
  },
  eventTypes: {
    proposalCreated: "Proposal created",
    votingStart: "Voting start",
    votingEnd: "Voting end",
    parameterActivation: "Parameter activation"
  },
  views: {
    upcoming: "Upcoming",
    past: "Past"
  },
  event: {
    viewProposal: "View proposal details",
    noProposal: "No linked proposal"
  },
  empty: {
    title: "No governance events",
    description: "There are no governance events matching the selected filters.",
    upcoming: "No upcoming governance events.",
    past: "No past governance events."
  },
  loading: "Loading governance events…",
  error: "Unable to load governance events. Please try again."
};

const resources = {
  en: {
    translation: {
      ...en,
      governanceCalendar
    }
  }
};

const supportedLanguage = typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("en")
  ? "en"
  : "en";

void i18n.use(initReactI18next).init({
  resources,
  lng: supportedLanguage,
  fallbackLng: "en",
  interpolation: { escapeValue: false }
});

export default i18n;