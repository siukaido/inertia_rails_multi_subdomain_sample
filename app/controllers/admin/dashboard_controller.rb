# frozen_string_literal: true

module Admin
  # 管理画面ダッシュボード
  class DashboardController < BaseController
    def index
      stats = {
        totalItems: 150,
        totalCategories: 12,
        totalUsers: 1200
      }

      render inertia: "dashboard", props: { stats: stats }
    end
  end
end
