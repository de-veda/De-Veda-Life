/**
 * One clip in three formats, smallest first: AV1 (Android, laptops, new iPhones), HEVC (other iPhones), then H.264 for
 * everything else. All three files are in public/video: name-av1.mp4, name-hevc.mp4 and name.mp4.
 */
export default function Sources({ name, media }: { name: string; media?: string }) {
  return (
    <>
      <source src={`/video/${name}-av1.mp4`} type='video/mp4; codecs="av01.0.05M.08"' media={media} />
      <source src={`/video/${name}-hevc.mp4`} type='video/mp4; codecs="hvc1.1.6.L93.B0"' media={media} />
      <source src={`/video/${name}.mp4`} type="video/mp4" media={media} />
    </>
  );
}
