exports.up = (pgm) => {
  pgm.createTable("jobs", {
    id: {
      type: "VARCHAR(50)",
      primaryKey: true,
    },

    company_id: {
      type: "VARCHAR(50)",
      notNull: true,
      references: "companies(id)",
      onDelete: "CASCADE",
    },

    category_id: {
      type: "VARCHAR(50)",
      notNull: true,
      references: "categories(id)",
      onDelete: "CASCADE",
    },

    title: {
      type: "TEXT",
      notNull: true,
    },

    description: {
      type: "TEXT",
      notNull: true,
    },

    job_type: {
      type: "TEXT",
    },

    experience_level: {
      type: "TEXT",
    },

    location_type: {
      type: "TEXT",
    },

    location_city: {
      type: "TEXT",
    },

    salary_min: {
      type: "INTEGER",
    },

    salary_max: {
      type: "INTEGER",
    },

    is_salary_visible: {
      type: "BOOLEAN",
      default: true,
    },

    status: {
      type: "TEXT",
      default: "open",
    },

    created_at: {
      type: "TIMESTAMP",
      default: pgm.func("CURRENT_TIMESTAMP"),
    },
  });
};

exports.down = (pgm) => {
  pgm.dropTable("jobs");
};
