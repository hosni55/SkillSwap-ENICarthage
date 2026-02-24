package com.university.skillswap.model.converter;

import com.university.skillswap.model.enums.PreferredLanguage;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter(autoApply = true)
public class PreferredLanguageConverter implements AttributeConverter<PreferredLanguage, String> {

    @Override
    public String convertToDatabaseColumn(PreferredLanguage attribute) {
        if (attribute == null) {
            return null;
        }
        return attribute.name();
    }

    @Override
    public PreferredLanguage convertToEntityAttribute(String dbData) {
        if (dbData == null) {
            return null;
        }
        try {
            return PreferredLanguage.valueOf(dbData.toUpperCase());
        } catch (IllegalArgumentException e) {
            // Fallback to EN if unknown value is found
            return PreferredLanguage.EN;
        }
    }
}
