// RightPanel/Details/DetailsView.jsx
import renderPostData from "./renderPostData";
import renderAPKInfo from "./renderAPKInfo";
import renderURLThreat from "./renderURLData";
import renderWhatsAppProfile from "./renderWhatsAppProfile";
import renderDocumentInfo from "./renderDocumentInfo";


export default function DetailsView({ detail }) {
  const type = detail?.requestMetaData?.outputDataType;
  const target = detail.targetData;

  return (
    <div className="mt-4 max-h-[72vh] overflow-y-scroll">
      {type === "POST_DATA" && renderPostData(detail)}
      {type === "APK_INFO" && renderAPKInfo(detail)}
      {type === "URL_THREAT" && renderURLThreat(detail)}
      {type === "WHATSAPP_PROFILE_INFO" && renderWhatsAppProfile(detail)}
      {
        type === "DOCUMENT_INFO" && renderDocumentInfo(detail)
      }

      {!type && (
        <div className="text-sm text-gray-500">Unknown format.</div>
      )}
    </div>
  );
}
