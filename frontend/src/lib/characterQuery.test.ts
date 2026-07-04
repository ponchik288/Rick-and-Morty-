import { describe, expect, it } from "vitest";
import {
  buildCharacterSearchParams,
  getCharactersErrorMessage,
  parseCharacterQuery,
} from "@/lib/characterQuery";

describe("characterQuery helpers", () => {
  it("parses URL search params into table state", () => {
    const params = new URLSearchParams("page=3&name=rick&status=alive&gender=male");

    expect(parseCharacterQuery(params)).toEqual({
      page: 2,
      pageSize: 20,
      name: "rick",
      status: "alive",
      gender: "male",
    });
  });

  it("builds clean URL params without empty defaults", () => {
    const query = buildCharacterSearchParams({
      page: 0,
      pageSize: 20,
      name: "  morty  ",
      status: "",
      gender: "male",
    });

    expect(query).toBe("name=morty&gender=male");
  });

  it("returns a friendly rate-limit message", () => {
    expect(getCharactersErrorMessage(429)).toContain("Too many requests");
  });
});
