# frozen_string_literal: true

module Www
  # www トップページ
  class HomeController < BaseController
    def index
      items = [
        {
          id: 1,
          title: "Item One",
          description: "This is the first sample item",
          category: "Category A",
          createdAt: Time.current.iso8601
        },
        {
          id: 2,
          title: "Item Two",
          description: "This is the second sample item",
          category: "Category B",
          createdAt: Time.current.iso8601
        },
        {
          id: 3,
          title: "Item Three",
          description: "This is the third sample item",
          category: "Category A",
          createdAt: Time.current.iso8601
        }
      ]

      render inertia: "home", props: { items: items }
    end
  end
end
