export interface DeletePetResult {
  id: string;
  deleted: boolean;
}

export class DeletePetResponseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DeletePetResponseError";
  }
}

export function deletePetResponse(body: string): DeletePetResult | null {
  try {
    return JSON.parse(body) as DeletePetResult;
  } catch {
    throw new DeletePetResponseError("Invalid delete-pet JSON response");
  }
}
