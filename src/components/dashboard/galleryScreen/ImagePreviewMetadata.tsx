import { IImage } from "@/interfaces";

const ImagePreviewMetadata: React.FC<{ image: IImage }> = ({ image }) => {
  const badgeCss = "rounded-lg border border-neutral-800 px-4 py-2 text-sm text-foreground-muted font-normal bg-transparent";
  const badgeSpanCss = "text-white/50 uppercase mr-2 font-semibold";

  const fields = [
    { label: "Model Id", value: image?.metadata.model },
    { label: "Guidance", value: image?.metadata.guidance },
    { label: "Size", value: image?.metadata.megapixels },
    { label: "Aspect Ratio", value: image?.metadata.aspect_ratio },
    { label: "Format", value: image?.metadata.output_format },
    { label: "Albums", value: image?.albums },
    { label: "Output Quality", value: image?.metadata.output_quality },
    { label: "Inference Steps", value: image?.metadata.num_inference_steps },
    { label: "Generated At", value: image?.createdAt },
  ];

  return (
    <>
      <hr />
      <p className="text-foreground/90 w-full flex flex-col mt-2 mb-3">
        <span className="text-foreground text-xl font-semibold">Prompt:</span>
        {image?.metadata.prompt || "--"}
      </p>
      <hr className="mb-6" />
      <div className="flex flex-wrap gap-3">
        {fields.map((item: any, idx) => (
          <div key={idx} className={badgeCss}>
            <span className={badgeSpanCss}>{item.label}:</span>
            {item.label === 'Albums' ?  
              item?.value?.map((album: any, idx: number) => {
                return <span key={idx} className="capitalize">{`${album?.title}${idx !== (item.value.length -1) ? ',' : ""} `}</span>
              }): item.value || "--"}
          </div>
        ))}
      </div>
    </>
  );
};

export default ImagePreviewMetadata;
