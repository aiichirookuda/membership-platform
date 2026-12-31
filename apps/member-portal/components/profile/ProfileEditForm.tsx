"use client";

import type { ProfileFormValues } from "@/types/profile";
import { useState } from "react";

type Props = {
  initialValues: ProfileFormValues;
};

export function ProfileEditForm({ initialValues }: Props) {

  const [formData, setFormData] = useState<ProfileFormValues>(initialValues);

  const handleChange = (key: keyof ProfileFormValues, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div>
      <div>ProfileEditForm</div>
      <form>
        <div>
          <label htmlFor="displayName">Display Name</label>
          <input type="text" id="displayName" name="displayName" value={formData.displayName} onChange={(e) => handleChange("displayName", e.target.value)}/>
        </div>
        <div>
          <label htmlFor="bio">Bio</label>
          <textarea id="bio" name="bio" value={formData.bio} onChange={(e) => handleChange("bio", e.target.value)} />
        </div>
      </form>
    </div>

  )
}
