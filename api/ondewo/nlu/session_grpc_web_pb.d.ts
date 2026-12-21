import * as grpcWeb from 'grpc-web';

import * as google_protobuf_empty_pb from 'google-protobuf/google/protobuf/empty_pb'; // proto import: "google/protobuf/empty.proto"
import * as ondewo_nlu_session_pb from '../../ondewo/nlu/session_pb'; // proto import: "ondewo/nlu/session.proto"
import * as ondewo_nlu_common_pb from '../../ondewo/nlu/common_pb'; // proto import: "ondewo/nlu/common.proto"


export class SessionsClient {
  constructor (hostname: string,
               credentials?: null | { [index: string]: string; },
               options?: null | { [index: string]: any; });

  detectIntent(
    request: ondewo_nlu_session_pb.DetectIntentRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.DetectIntentResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.DetectIntentResponse>;

  interruptTurn(
    request: ondewo_nlu_session_pb.InterruptTurnRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.InterruptTurnResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.InterruptTurnResponse>;

  prepareWarmTransferIntro(
    request: ondewo_nlu_session_pb.PrepareWarmTransferIntroRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.PrepareWarmTransferIntroResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.PrepareWarmTransferIntroResponse>;

  getWarmTransferIntroOutcome(
    request: ondewo_nlu_session_pb.GetWarmTransferIntroOutcomeRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.WarmTransferIntroOutcome) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.WarmTransferIntroOutcome>;

  listSessions(
    request: ondewo_nlu_session_pb.ListSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListSessionsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListSessionsResponse>;

  getSession(
    request: ondewo_nlu_session_pb.GetSessionRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.Session) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.Session>;

  createSession(
    request: ondewo_nlu_session_pb.CreateSessionRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.Session) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.Session>;

  createSessionStep(
    request: ondewo_nlu_session_pb.CreateSessionStepRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.SessionStep) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.SessionStep>;

  getSessionStep(
    request: ondewo_nlu_session_pb.GetSessionStepRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.SessionStep) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.SessionStep>;

  updateSessionStep(
    request: ondewo_nlu_session_pb.UpdateSessionStepRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.SessionStep) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.SessionStep>;

  deleteSessionStep(
    request: ondewo_nlu_session_pb.DeleteSessionStepRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: google_protobuf_empty_pb.Empty) => void
  ): grpcWeb.ClientReadableStream<google_protobuf_empty_pb.Empty>;

  deleteSession(
    request: ondewo_nlu_session_pb.DeleteSessionRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: google_protobuf_empty_pb.Empty) => void
  ): grpcWeb.ClientReadableStream<google_protobuf_empty_pb.Empty>;

  listSessionLabels(
    request: ondewo_nlu_session_pb.ListSessionLabelsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListSessionLabelsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListSessionLabelsResponse>;

  listSessionLabelsOfAllSessions(
    request: ondewo_nlu_session_pb.ListSessionLabelsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListSessionLabelsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListSessionLabelsResponse>;

  listLanguageCodesOfAllSessions(
    request: ondewo_nlu_session_pb.ListLanguageCodesOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListLanguageCodesResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListLanguageCodesResponse>;

  listMatchedIntentsOfAllSessions(
    request: ondewo_nlu_session_pb.ListMatchedIntentsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListMatchedIntentsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListMatchedIntentsResponse>;

  listMatchedEntityTypesOfAllSessions(
    request: ondewo_nlu_session_pb.ListMatchedEntityTypesOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListMatchedEntityTypesResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListMatchedEntityTypesResponse>;

  listUserIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListUserIdsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListUserIdsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListUserIdsResponse>;

  listIdentifiedUserIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListIdentifiedUserIdsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListIdentifiedUserIdsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListIdentifiedUserIdsResponse>;

  listTagsOfAllSessions(
    request: ondewo_nlu_session_pb.ListTagsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListTagsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListTagsResponse>;

  listInputContextsOfAllSessions(
    request: ondewo_nlu_session_pb.ListInputContextsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListInputContextsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListInputContextsResponse>;

  listOutputContextsOfAllSessions(
    request: ondewo_nlu_session_pb.ListOutputContextsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListOutputContextsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListOutputContextsResponse>;

  listPlatformsOfAllSessions(
    request: ondewo_nlu_session_pb.ListPlatformsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListPlatformsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListPlatformsResponse>;

  listAccountIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListAccountIdsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListAccountIdsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListAccountIdsResponse>;

  listPropertyIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListPropertyIdsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListPropertyIdsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListPropertyIdsResponse>;

  listDatastreamIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListDatastreamIdsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListDatastreamIdsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListDatastreamIdsResponse>;

  listOriginIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListOriginIdsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListOriginIdsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListOriginIdsResponse>;

  addSessionLabels(
    request: ondewo_nlu_session_pb.AddSessionLabelsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.Session) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.Session>;

  deleteSessionLabels(
    request: ondewo_nlu_session_pb.DeleteSessionLabelsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.Session) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.Session>;

  addSessionComment(
    request: ondewo_nlu_session_pb.AddSessionCommentRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_common_pb.Comment) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_common_pb.Comment>;

  deleteSessionComments(
    request: ondewo_nlu_session_pb.DeleteSessionCommentsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.Session) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.Session>;

  updateSessionComments(
    request: ondewo_nlu_session_pb.UpdateSessionCommentsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.Session) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.Session>;

  listSessionComments(
    request: ondewo_nlu_session_pb.ListSessionCommentsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListSessionCommentsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListSessionCommentsResponse>;

  listSessionCommentsOfAllSessions(
    request: ondewo_nlu_session_pb.ListSessionCommentsOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListSessionCommentsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListSessionCommentsResponse>;

  addSessionFeedback(
    request: ondewo_nlu_session_pb.AddSessionFeedbackRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.SessionFeedback) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.SessionFeedback>;

  addSessionStepFeedback(
    request: ondewo_nlu_session_pb.AddSessionStepFeedbackRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.SessionFeedback) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.SessionFeedback>;

  getSessionFeedback(
    request: ondewo_nlu_session_pb.GetSessionFeedbackRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.SessionFeedback) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.SessionFeedback>;

  updateSessionFeedback(
    request: ondewo_nlu_session_pb.UpdateSessionFeedbackRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.SessionFeedback) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.SessionFeedback>;

  deleteSessionFeedback(
    request: ondewo_nlu_session_pb.DeleteSessionFeedbackRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: google_protobuf_empty_pb.Empty) => void
  ): grpcWeb.ClientReadableStream<google_protobuf_empty_pb.Empty>;

  listSessionFeedback(
    request: ondewo_nlu_session_pb.ListSessionFeedbackRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListSessionFeedbackResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListSessionFeedbackResponse>;

  listSessionFeedbackOfAllSessions(
    request: ondewo_nlu_session_pb.ListSessionFeedbackOfAllSessionsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListSessionFeedbackResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListSessionFeedbackResponse>;

  getFeedbackStatistics(
    request: ondewo_nlu_session_pb.GetFeedbackStatisticsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.GetFeedbackStatisticsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.GetFeedbackStatisticsResponse>;

  getFeedbackStatisticsTimeSeries(
    request: ondewo_nlu_session_pb.GetFeedbackStatisticsTimeSeriesRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.GetFeedbackStatisticsTimeSeriesResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.GetFeedbackStatisticsTimeSeriesResponse>;

  listSessionReviews(
    request: ondewo_nlu_session_pb.ListSessionReviewsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListSessionReviewsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListSessionReviewsResponse>;

  getSessionReview(
    request: ondewo_nlu_session_pb.GetSessionReviewRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.SessionReview) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.SessionReview>;

  getLatestSessionReview(
    request: ondewo_nlu_session_pb.GetLatestSessionReviewRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.SessionReview) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.SessionReview>;

  createSessionReview(
    request: ondewo_nlu_session_pb.CreateSessionReviewRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.SessionReview) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.SessionReview>;

  getAudioFiles(
    request: ondewo_nlu_session_pb.GetAudioFilesRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.GetAudioFilesResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.GetAudioFilesResponse>;

  addAudioFiles(
    request: ondewo_nlu_session_pb.AddAudioFilesRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.AddAudioFilesResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.AddAudioFilesResponse>;

  deleteAudioFiles(
    request: ondewo_nlu_session_pb.DeleteAudioFilesRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.DeleteAudioFilesResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.DeleteAudioFilesResponse>;

  getAudioFileOfSession(
    request: ondewo_nlu_session_pb.GetAudioFileOfSessionRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.AudioFileResource) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.AudioFileResource>;

  listAudioFiles(
    request: ondewo_nlu_session_pb.ListAudioFilesRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListAudioFilesResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListAudioFilesResponse>;

  listLlmAgentTeamRuns(
    request: ondewo_nlu_session_pb.ListLlmAgentTeamRunsRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.ListLlmAgentTeamRunsResponse) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.ListLlmAgentTeamRunsResponse>;

  getLlmAgentTeamConfigSnapshot(
    request: ondewo_nlu_session_pb.GetLlmAgentTeamConfigSnapshotRequest,
    metadata: grpcWeb.Metadata | undefined,
    callback: (err: grpcWeb.RpcError,
               response: ondewo_nlu_session_pb.LlmAgentTeamConfigSnapshot) => void
  ): grpcWeb.ClientReadableStream<ondewo_nlu_session_pb.LlmAgentTeamConfigSnapshot>;

}

export class SessionsPromiseClient {
  constructor (hostname: string,
               credentials?: null | { [index: string]: string; },
               options?: null | { [index: string]: any; });

  detectIntent(
    request: ondewo_nlu_session_pb.DetectIntentRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.DetectIntentResponse>;

  interruptTurn(
    request: ondewo_nlu_session_pb.InterruptTurnRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.InterruptTurnResponse>;

  prepareWarmTransferIntro(
    request: ondewo_nlu_session_pb.PrepareWarmTransferIntroRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.PrepareWarmTransferIntroResponse>;

  getWarmTransferIntroOutcome(
    request: ondewo_nlu_session_pb.GetWarmTransferIntroOutcomeRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.WarmTransferIntroOutcome>;

  listSessions(
    request: ondewo_nlu_session_pb.ListSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListSessionsResponse>;

  getSession(
    request: ondewo_nlu_session_pb.GetSessionRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.Session>;

  createSession(
    request: ondewo_nlu_session_pb.CreateSessionRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.Session>;

  createSessionStep(
    request: ondewo_nlu_session_pb.CreateSessionStepRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.SessionStep>;

  getSessionStep(
    request: ondewo_nlu_session_pb.GetSessionStepRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.SessionStep>;

  updateSessionStep(
    request: ondewo_nlu_session_pb.UpdateSessionStepRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.SessionStep>;

  deleteSessionStep(
    request: ondewo_nlu_session_pb.DeleteSessionStepRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<google_protobuf_empty_pb.Empty>;

  deleteSession(
    request: ondewo_nlu_session_pb.DeleteSessionRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<google_protobuf_empty_pb.Empty>;

  listSessionLabels(
    request: ondewo_nlu_session_pb.ListSessionLabelsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListSessionLabelsResponse>;

  listSessionLabelsOfAllSessions(
    request: ondewo_nlu_session_pb.ListSessionLabelsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListSessionLabelsResponse>;

  listLanguageCodesOfAllSessions(
    request: ondewo_nlu_session_pb.ListLanguageCodesOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListLanguageCodesResponse>;

  listMatchedIntentsOfAllSessions(
    request: ondewo_nlu_session_pb.ListMatchedIntentsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListMatchedIntentsResponse>;

  listMatchedEntityTypesOfAllSessions(
    request: ondewo_nlu_session_pb.ListMatchedEntityTypesOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListMatchedEntityTypesResponse>;

  listUserIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListUserIdsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListUserIdsResponse>;

  listIdentifiedUserIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListIdentifiedUserIdsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListIdentifiedUserIdsResponse>;

  listTagsOfAllSessions(
    request: ondewo_nlu_session_pb.ListTagsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListTagsResponse>;

  listInputContextsOfAllSessions(
    request: ondewo_nlu_session_pb.ListInputContextsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListInputContextsResponse>;

  listOutputContextsOfAllSessions(
    request: ondewo_nlu_session_pb.ListOutputContextsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListOutputContextsResponse>;

  listPlatformsOfAllSessions(
    request: ondewo_nlu_session_pb.ListPlatformsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListPlatformsResponse>;

  listAccountIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListAccountIdsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListAccountIdsResponse>;

  listPropertyIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListPropertyIdsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListPropertyIdsResponse>;

  listDatastreamIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListDatastreamIdsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListDatastreamIdsResponse>;

  listOriginIdsOfAllSessions(
    request: ondewo_nlu_session_pb.ListOriginIdsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListOriginIdsResponse>;

  addSessionLabels(
    request: ondewo_nlu_session_pb.AddSessionLabelsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.Session>;

  deleteSessionLabels(
    request: ondewo_nlu_session_pb.DeleteSessionLabelsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.Session>;

  addSessionComment(
    request: ondewo_nlu_session_pb.AddSessionCommentRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_common_pb.Comment>;

  deleteSessionComments(
    request: ondewo_nlu_session_pb.DeleteSessionCommentsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.Session>;

  updateSessionComments(
    request: ondewo_nlu_session_pb.UpdateSessionCommentsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.Session>;

  listSessionComments(
    request: ondewo_nlu_session_pb.ListSessionCommentsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListSessionCommentsResponse>;

  listSessionCommentsOfAllSessions(
    request: ondewo_nlu_session_pb.ListSessionCommentsOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListSessionCommentsResponse>;

  addSessionFeedback(
    request: ondewo_nlu_session_pb.AddSessionFeedbackRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.SessionFeedback>;

  addSessionStepFeedback(
    request: ondewo_nlu_session_pb.AddSessionStepFeedbackRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.SessionFeedback>;

  getSessionFeedback(
    request: ondewo_nlu_session_pb.GetSessionFeedbackRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.SessionFeedback>;

  updateSessionFeedback(
    request: ondewo_nlu_session_pb.UpdateSessionFeedbackRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.SessionFeedback>;

  deleteSessionFeedback(
    request: ondewo_nlu_session_pb.DeleteSessionFeedbackRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<google_protobuf_empty_pb.Empty>;

  listSessionFeedback(
    request: ondewo_nlu_session_pb.ListSessionFeedbackRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListSessionFeedbackResponse>;

  listSessionFeedbackOfAllSessions(
    request: ondewo_nlu_session_pb.ListSessionFeedbackOfAllSessionsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListSessionFeedbackResponse>;

  getFeedbackStatistics(
    request: ondewo_nlu_session_pb.GetFeedbackStatisticsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.GetFeedbackStatisticsResponse>;

  getFeedbackStatisticsTimeSeries(
    request: ondewo_nlu_session_pb.GetFeedbackStatisticsTimeSeriesRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.GetFeedbackStatisticsTimeSeriesResponse>;

  listSessionReviews(
    request: ondewo_nlu_session_pb.ListSessionReviewsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListSessionReviewsResponse>;

  getSessionReview(
    request: ondewo_nlu_session_pb.GetSessionReviewRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.SessionReview>;

  getLatestSessionReview(
    request: ondewo_nlu_session_pb.GetLatestSessionReviewRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.SessionReview>;

  createSessionReview(
    request: ondewo_nlu_session_pb.CreateSessionReviewRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.SessionReview>;

  getAudioFiles(
    request: ondewo_nlu_session_pb.GetAudioFilesRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.GetAudioFilesResponse>;

  addAudioFiles(
    request: ondewo_nlu_session_pb.AddAudioFilesRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.AddAudioFilesResponse>;

  deleteAudioFiles(
    request: ondewo_nlu_session_pb.DeleteAudioFilesRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.DeleteAudioFilesResponse>;

  getAudioFileOfSession(
    request: ondewo_nlu_session_pb.GetAudioFileOfSessionRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.AudioFileResource>;

  listAudioFiles(
    request: ondewo_nlu_session_pb.ListAudioFilesRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListAudioFilesResponse>;

  listLlmAgentTeamRuns(
    request: ondewo_nlu_session_pb.ListLlmAgentTeamRunsRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.ListLlmAgentTeamRunsResponse>;

  getLlmAgentTeamConfigSnapshot(
    request: ondewo_nlu_session_pb.GetLlmAgentTeamConfigSnapshotRequest,
    metadata?: grpcWeb.Metadata
  ): Promise<ondewo_nlu_session_pb.LlmAgentTeamConfigSnapshot>;

}

