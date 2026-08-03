"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Check,
  Globe2,
  LoaderCircle,
  MapPin,
  Search,
} from "lucide-react";
import { useDeferredValue, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  FormControl,
  FormStepActions,
  formInputClassName,
} from "@/features/pmb/components/application-form/form-controls";
import { StepHeading } from "@/features/pmb/components/application-form/personal-step";
import { useVillageSearch } from "@/features/pmb/hooks/use-application-form";
import {
  addressDataSchema,
  type AddressDataFormValues,
} from "@/features/pmb/schemas/application-form.schema";
import type {
  AddressData,
  Citizenship,
  VillageOption,
} from "@/features/pmb/types/application-form.types";
import { getApiErrorMessage } from "@/lib/api-error";

export function AddressStep({
  citizenship,
  defaultValues,
  onNext,
  onBack,
  isSaving,
}: {
  citizenship: Citizenship;
  defaultValues: AddressData;
  onNext: (values: AddressData) => void;
  onBack: (values: AddressData) => void;
  isSaving: boolean;
}) {
  const [searchQuery, setSearchQuery] = useState(defaultValues.villageName);
  const deferredQuery = useDeferredValue(searchQuery);
  const {
    data: villages = [],
    error: villageSearchError,
    isError: isVillageSearchError,
    isFetching,
  } = useVillageSearch(deferredQuery);
  const {
    register,
    handleSubmit,
    control,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<AddressDataFormValues>({
    resolver: zodResolver(addressDataSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      citizenship,
      ...defaultValues,
    },
  });
  const selectedVillageId = useWatch({ control, name: "villageId" });
  const selectedVillageName = useWatch({ control, name: "villageName" });
  const selectedDistrict = useWatch({ control, name: "district" });
  const selectedCity = useWatch({ control, name: "city" });
  const selectedProvince = useWatch({ control, name: "province" });
  const selectedPostalCode = useWatch({ control, name: "postalCode" });

  function selectVillage(village: VillageOption) {
    setSearchQuery(village.name);
    setValue("villageId", village.id, { shouldValidate: true });
    setValue("villageName", village.name, { shouldValidate: true });
    setValue("district", village.district);
    setValue("city", village.city);
    setValue("province", village.province);
    setValue("postalCode", village.postalCode);
  }

  function updateVillageQuery(value: string) {
    setSearchQuery(value);
    setValue("villageId", "");
    setValue("villageName", value);
    setValue("district", "");
    setValue("city", "");
    setValue("province", "");
    setValue("postalCode", "");
  }

  return (
    <form
      onSubmit={handleSubmit((values) => onNext(toAddressData(values)))}
      noValidate
    >
      <input type="hidden" {...register("citizenship")} />
      <StepHeading
        icon={
          citizenship === "WNI" ? (
            <MapPin className="size-5" />
          ) : (
            <Globe2 className="size-5" />
          )
        }
        eyebrow="Langkah 2"
        title="Data alamat"
        description={
          citizenship === "WNI"
            ? "Cari desa atau kelurahan agar wilayah administratif terisi otomatis."
            : "Isi alamat lengkap di negara asal sesuai dokumen resmi."
        }
      />

      {citizenship === "WNI" ? (
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <input type="hidden" {...register("villageId")} />
          <input type="hidden" {...register("villageName")} />
          <input type="hidden" {...register("district")} />
          <input type="hidden" {...register("city")} />
          <input type="hidden" {...register("province")} />
          <input type="hidden" {...register("postalCode")} />
          <div className="relative sm:col-span-2">
            <FormControl
              label="Desa/Kelurahan"
              error={errors.villageName?.message}
              helper="Ketik minimal 2 karakter, lalu pilih dari hasil pencarian."
            >
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={searchQuery}
                  onChange={(event) => updateVillageQuery(event.target.value)}
                  className={`${formInputClassName} pl-11 pr-11`}
                  placeholder="Contoh: Cicaheum"
                  autoComplete="off"
                />
                {isFetching && (
                  <LoaderCircle className="absolute right-4 top-1/2 size-4 -translate-y-1/2 animate-spin text-blue-600" />
                )}
              </div>
            </FormControl>

            {isVillageSearchError && (
              <p className="mt-2 text-xs font-semibold text-rose-600">
                {getApiErrorMessage(
                  villageSearchError,
                  "Data desa belum dapat dimuat. Silakan coba kembali.",
                )}
              </p>
            )}

            {!selectedVillageId &&
              searchQuery.trim().length >= 2 &&
              villages.length > 0 && (
              <div className="absolute left-0 right-0 top-[76px] z-20 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                {villages.map((village) => (
                  <button
                    type="button"
                    key={village.id}
                    onClick={() => selectVillage(village)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-left transition-colors hover:bg-blue-50"
                  >
                    <span>
                      <span className="block text-sm font-bold text-slate-900">
                        {village.name}
                      </span>
                      <span className="mt-0.5 block text-[11px] text-slate-500">
                        {village.district}, {village.city}
                      </span>
                    </span>
                    <Check className="size-4 shrink-0 text-blue-600" />
                  </button>
                ))}
              </div>
              )}
          </div>

          {selectedVillageId && (
            <div className="sm:col-span-2">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-4">
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-emerald-600 shadow-sm">
                    <Check className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-emerald-900">
                      Wilayah ditemukan
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-slate-900">
                      {selectedVillageName}
                    </p>
                  </div>
                </div>
                <dl className="mt-4 grid gap-3 border-t border-emerald-100 pt-4 sm:grid-cols-2">
                  <LocationDetail label="Kecamatan" value={selectedDistrict} />
                  <LocationDetail label="Kabupaten/Kota" value={selectedCity} />
                  <LocationDetail label="Provinsi" value={selectedProvince} />
                  <LocationDetail label="Kode Pos" value={selectedPostalCode} />
                </dl>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-7 grid gap-5">
          <FormControl
            label="Alamat lengkap"
            error={errors.fullAddress?.message}
          >
            <textarea
              {...register("fullAddress")}
              className={`${formInputClassName} min-h-32 resize-y py-3.5`}
              placeholder="Jalan, kota, wilayah, dan kode pos"
            />
          </FormControl>
        </div>
      )}

      <FormStepActions
        isSaving={isSaving}
        onBack={() => onBack(toAddressData(getValues()))}
      />
    </form>
  );
}

function toAddressData(values: AddressDataFormValues): AddressData {
  return {
    villageId: values.villageId,
    villageName: values.villageName,
    district: values.district,
    city: values.city,
    province: values.province,
    postalCode: values.postalCode,
    fullAddress: values.fullAddress,
  };
}

function LocationDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] font-bold uppercase tracking-wide text-emerald-700/70">
        {label}
      </dt>
      <dd className="mt-1 text-xs font-bold text-slate-800">{value || "-"}</dd>
    </div>
  );
}
