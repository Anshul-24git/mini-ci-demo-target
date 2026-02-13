import { describe, expect, it } from "vitest";

import {
  DeletePetResponseError,
  deletePetResponse
} from "./petstore-client";

describe("deletePetResponse", () => {
  it("returns parsed object for valid JSON", () => {
    const result = deletePetResponse('{"id":"pet-123","deleted":true}');

    expect(result).toEqual({ id: "pet-123", deleted: true });
  });

  it("throws a predictable error for invalid JSON", () => {
    expect(() => deletePetResponse("{ bad json ")).toThrow(DeletePetResponseError);
    expect(() => deletePetResponse("{ bad json ")).toThrow(
      "Invalid delete-pet JSON response"
    );
  });

  it("returns null when response body is empty", () => {
    expect(deletePetResponse("")).toBeNull();
  });
});
