Rails.application.routes.draw do
  # Redirect to localhost from 127.0.0.1 to use same IP address with Vite server
  constraints(host: "127.0.0.1") do
    get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
  end

  # Admin サブドメイン
  constraints subdomain: /^(?:.*)admin(\.|$)/ do
    scope module: :admin do
      root "dashboard#index", as: :admin_root
    end
  end

  # www サブドメイン（またはサブドメインなし）
  constraints subdomain: /^(www\.?)?$/ do
    scope module: :www do
      root "home#index", as: :www_root
    end
  end

  # デフォルトルート（開発用：localhost でアクセスした場合）
  root "www/home#index"

  # Health check
  get "up" => "rails/health#show", as: :rails_health_check
end
