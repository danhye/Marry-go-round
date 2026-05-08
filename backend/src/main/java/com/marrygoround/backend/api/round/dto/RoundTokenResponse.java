package com.marrygoround.backend.api.round.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class RoundTokenResponse {

    private String openViduToken;

    private String partnerId;

    private int roundNumber;

    private String openViduSessionId;
}
