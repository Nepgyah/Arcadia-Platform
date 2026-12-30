'use client';

import SetLocaleAction from "@/actions/locale/setLocaleActions";
import { CreateInfoToaster } from "@/lib/toasterCreator";
import { Switch } from "@chakra-ui/react";
import { useTranslations } from "next-intl";
import { useState } from "react";

export default function ChangeLanguage() {
    const t = useTranslations('feedback')
    const [checked, setChecked] = useState(false)

    const handleLocaleChange = async (checked: boolean) => {
      CreateInfoToaster(t('changing_locale'))
      setChecked(checked)
      await SetLocaleAction(checked ? 'en': 'ja')
    }
    return (
      <div id="change-language">
          <Switch.Root
            checked={checked}
            onCheckedChange={(e) => handleLocaleChange(e.checked)}
          >
          <Switch.HiddenInput />
          <Switch.Control>
              <Switch.Thumb />
          </Switch.Control>
          <Switch.Label>{checked ? 'English' : '日本語'}</Switch.Label>
          </Switch.Root>
      </div>
    )
}