exports.up = (pgm) => {
  pgm.createTable("categories", {
    id: {
      type: "VARCHAR(50)",
      primaryKey: true,
    },

    name: {
      type: "TEXT",
      notNull: true,
    },

    created_at: {
      type: "TIMESTAMP",
      default: pgm.func("CURRENT_TIMESTAMP"),
    },
  });
};

exports.down = (pgm) => {
  pgm.dropTable("categories");
};
