"use client";

import { ContactsPage } from "./components/contacts-page";
import ContactsSettingsPage from "./components/admin/general-settings";
import { AppPageGate } from "@genius/workspace-plugin-sdk/host/plugins/app-page-gate";

function ContactsRoutePage() {
	return (
		<AppPageGate app="app-contacts">
			<ContactsPage />
		</AppPageGate>
	);
}

/** Screens by the name the thin page files in src/app ask for. */
export default { contacts: ContactsRoutePage, "admin/general": ContactsSettingsPage };
