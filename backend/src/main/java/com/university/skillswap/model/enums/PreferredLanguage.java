package com.university.skillswap.model.enums;

import com.fasterxml.jackson.annotation.JsonCreator;

public enum PreferredLanguage {
    EN,
    FR;

    @JsonCreator
    public static PreferredLanguage fromString(String value) {
        if (value == null)
            return EN;
        try {
            return PreferredLanguage.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            return EN;
        }
    }
}
