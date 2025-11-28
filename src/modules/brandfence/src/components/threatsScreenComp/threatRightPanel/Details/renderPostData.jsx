// RightPanel/Details/renderPostData.jsx
import Info from "../Shared/Info";
import UrlField from "../Shared/UrlField";
import ImageList from "../Shared/ImageList";
import VideoList from "../Shared/VideoList";
import ImageBlock from "../Shared/ImageBlock";
import { formatDateShort } from "../utils";

export default function renderPostData(detail) {
  const { targetData, requestMetaData } = detail;

  return (
    <div className="space-y-4">
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <Info label="Post Owner" value={targetData?.post_owner_name} />
        <Info label="Updated" value={formatDateShort(detail?.updatedAt)} />

        <UrlField label="Post Owner Link" url={targetData?.post_owner_link} />
        <UrlField label="Post Link" url={targetData?.post_link} />

        <Info
          label="Posted"
          value={formatDateShort(targetData?.datetime)}
        />

        {requestMetaData?.platform === "YOUTUBE" && (
          <Info label="Video Duration" value={targetData?.video_duration} />
        )}
      </div>

      <div className="p-4 border bg-[#E4E5E55E] rounded-md space-y-4">
        {targetData?.post_title && (
          <p className="text-sm leading-6 text-[#4a4a4a]">
            About {targetData?.post_title}
          </p>
        )}

        {targetData?.post_content && (
          <p className="text-sm leading-6 text-[#4a4a4a]">
            <b>Content:</b> {targetData.post_content}
          </p>
        )}

        <ImageList label="Images" items={targetData?.media_post?.images} />
        <VideoList label="Videos" items={targetData?.media_post?.videos} />

        {targetData?.media_post?.snapshot && (
          <ImageBlock
            label="Screenshot"
            src={targetData.media_post.snapshot}
          />
        )}

        {targetData?.media_post?.thumbnail && (
          <ImageBlock
            label="Thumbnail"
            src={targetData.media_post.thumbnail}
          />
        )}
      </div>
    </div>
  );
}
